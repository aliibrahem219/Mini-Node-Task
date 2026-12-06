const driversService = require("../../services/drivers");
const {
  validateCreateDriver,
  validateUpdateDriverLocation
} = require("../../validators/drivers");
// Register Driver
// method : POST
// API : drivers/register
// state : public
const registerDriverController = async (req, res) => {
  try {
    const { error } = await validateCreateDriver(req.body);
    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }
    const driver = await driversService.registerDriver(req.body);

    res.status(201).json({
      success: true,
      data: driver,
      message: "Driver Account Created Successfully !!"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Driver Location
// method : PUT
// API : drivers/update-location/:id
// state : private (only driver himself)
const updateDriverLocationController = async (req, res) => {
  try {
    const { error } = await validateUpdateDriverLocation(req.body);
    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }

    const driver = await driversService.updateDriverLocation(
      req.user.profile.id,
      req.body.location,
    );

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};



// Update Driver Location For Orders
// method : PUT
// API : drivers/update-location-for-orders/:id
// state : private (only driver himself)
const updateDriverLocationForOrdersController = async (req, res) => {
  try {
    const { error } = await validateUpdateDriverLocation(req.body);
    if (error) {
      return res
        .status(400)
        .json({ success: false, message: req.t(error.details[0].message) });
    }

    const driver = await driversService.updateDriverLocationForTraking(

      req.user.profile.id,
      req.user.profile.isAvailable,
      req.body.location,
      req.params.id,
    );

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  registerDriverController,
  updateDriverLocationController,
  updateDriverLocationForOrdersController,

};
