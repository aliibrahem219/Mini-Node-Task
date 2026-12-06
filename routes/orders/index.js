const ordersRouter = require("express").Router();
const ordersController = require("../../controllers/orders");
const {
  auth, requirePermission
} = require("../../middlewares/common");
ordersRouter.post(
  "/create",
  auth,
  requirePermission("customer.permission"),
  ordersController.createOrderController,
);

ordersRouter.get(
  "/accept-order/:id",
  auth,
  requirePermission("driver.permission"),
  ordersController.acceptOrderController,
);

ordersRouter.get(
  "/complete-order/:id",
  auth,
  requirePermission("driver.permission"),
  ordersController.completeOrderController,
);

ordersRouter.get(
  "/:id",
  auth,

  ordersController.getSingleOrderController,
);

module.exports = ordersRouter;
