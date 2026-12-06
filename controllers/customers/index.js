const customersService = require("../../services/customers");
const {
  validateCreateCustomer,
  validateUpdateCustomerLocation,
} = require("../../validators/customers");
// Register Customer
// method : POST
// API : customers/register
// state : public
const registerCustomerController = async (req, res) => {
  try {
    const { error } = await validateCreateCustomer(req.body);
    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }
    const customer = await customersService.registerCustomer(req.body);

    res.status(201).json({
      success: true,
      data: customer,
      message: "Customer Account Created Successfully !!",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
// Update Customer Location
// method : PUT
// API : customers/update-location
// state : private (only customer himself)
const updateCustomerLocationController = async (req, res) => {
  try {
    const { error } = await validateUpdateCustomerLocation(req.body);
    if (error) {
      return res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    }
    const customer = await customersService.updateCustomerLocation(
      req.user.profile._id,
      req.body.location,
    );

    res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Find Nearest Driver
// method : GET
// API : customers/find-nearest-driver
// state : private (only customer himself)
const findNearestDriversController = async (req, res) => {
  try {
    const drivers = await customersService.findNearestDrivers(
      req.user.profile._id,
    );

    res.status(200).json({
      success: true,
      data: drivers,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerCustomerController,
  updateCustomerLocationController,
  findNearestDriversController
};
