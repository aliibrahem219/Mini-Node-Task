const ordersService = require("../../services/orders");
const {
  validateCreateOrder,
} = require("../../validators/orders");

// Create Order
// method : POST
// API : orders/create
// state :private (only customer)
// Depending on the description of task we need the order just for create a room so I don't add a specific data
const createOrderController = async (req, res) => {
  try {
    const payload = {
      customer: req.user.profile._id.toString(),
    };

    const { error } = await validateCreateOrder(payload);

    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }
    const order = await ordersService.createOrder(payload);
    return res.status(201).json({
      success: true,
      data: order,
      message: "Order Created Successfully !!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
// Accept Order
// method : GET
// API : orders/accept-order/:orderId
// state :private (only driver)
const acceptOrderController = async (req, res) => {
  try {
    const order = await ordersService.acceptOrder({
      orderId: req.params.id,
      driverId: req.user.profile._id,
    });
    res.status(200).json({
      success: true,
      data: order,
      message: "Order Accepted Successfully !!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Complete Order
// method : GET
// API : orders/complete-order/:orderId
// state :private (only driver)
const completeOrderController = async (req, res) => {
  try {
    const order = await ordersService.completeOrder({
      orderId: req.params.id,
      driverId: req.user.profile._id,
    });
    res.status(200).json({
      success: true,
      data: order,
      message: "Order Completed Successfully !!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
// Get Single Order
// method : GET
// API : orders/:orderId
// state :private (driver or customer)
const getSingleOrderController = async (req, res) => {
  try {
    const order = await ordersService.getSingleOrder(req.params.id);
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrderController,
  acceptOrderController,
  completeOrderController, getSingleOrderController
};
