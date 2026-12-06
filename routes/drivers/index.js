const driversRouter = require("express").Router();
const driversController = require("../../controllers/drivers");
const {
  auth,
  requirePermission,
  validateObjectId,
} = require("../../middlewares/common");
driversRouter.post(
  "/register",
  driversController.registerDriverController,
);

driversRouter.put(
  "/update-location",
  auth,
  requirePermission("driver.permission"),
  driversController.updateDriverLocationController,
);
driversRouter.put(
  "/update-location-for-orders/:id",
  validateObjectId,
  auth,
  requirePermission("driver.permission"),
  driversController.updateDriverLocationForOrdersController,
);

module.exports = driversRouter;
