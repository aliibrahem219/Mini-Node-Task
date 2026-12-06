const customersRouter = require("express").Router();
const customersController = require("../../controllers/customers");
const {
  auth,
  requirePermission,
} = require("../../middlewares/common");
customersRouter.post(
  "/register",
  customersController.registerCustomerController,
);

customersRouter.put(
  "/update-location",
  auth,
  requirePermission("customer.permission"),
  customersController.updateCustomerLocationController,
);

customersRouter.get(
  "/find-nearest-drivers",
  auth,
  requirePermission("customer.permission"),
  customersController.findNearestDriversController,
);


module.exports = customersRouter;
