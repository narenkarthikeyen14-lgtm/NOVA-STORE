
const sequelize = require("../config/database");
const { Order, OrderItem, Product, User } = require("../models");

// Place a new order
const createOrder = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { shippingAddress, items } = req.body;

    if (
      !shippingAddress ||
      !shippingAddress.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      await transaction.rollback();
      return res.status(400).json({
        message: "Shipping address and cart items are required",
      });
    }

    const quantities = new Map();

    for (const item of items) {
      const productId = Number(item.productId);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        productId <= 0 ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        await transaction.rollback();
        return res.status(400).json({
          message: "Invalid product or quantity",
        });
      }

      quantities.set(
        productId,
        (quantities.get(productId) || 0) + quantity
      );
    }

    const orderItems = [];
    let total = 0;

    for (const [productId, quantity] of quantities) {
      const product = await Product.findByPk(productId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!product) {
        await transaction.rollback();
        return res.status(404).json({
          message: `Product ${productId} not found`,
        });
      }

      if (product.stock < quantity) {
        await transaction.rollback();
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }

      const price = Number(product.price);
      total += price * quantity;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        price,
        quantity,
      });

      await product.update(
        { stock: product.stock - quantity },
        { transaction }
      );
    }

    const order = await Order.create(
      {
        userId: req.user.id,
        total,
        shippingAddress: shippingAddress.trim(),
        status: "pending",
      },
      { transaction }
    );

    await OrderItem.bulkCreate(
      orderItems.map((item) => ({
        ...item,
        orderId: order.id,
      })),
      { transaction }
    );

    await transaction.commit();

    res.status(201).json({
      message: "Order placed successfully",
      orderId: order.id,
      total,
    });
  } catch (error) {
    await transaction.rollback();

    console.error("Create order error:", error);

    res.status(500).json({
      message: "Unable to place order",
    });
  }
};

// Get logged-in customer's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: OrderItem,
          as: "items",
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch your orders",
    });
  }
};

// Get all orders (admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: OrderItem,
          as: "items",
        },
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch orders",
    });
  }
};

// Update order status (admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    await order.update({ status });

    res.json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to update order status",
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
