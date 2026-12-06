const authUserModel = require("./auth_user");

const orderModel = require("./order");

const driverModel = require("./driver");

const customerModel = require("./customer");

const roleModel = require("./role");
const groupModel = require("./group");
const permissionModel = require("./permission");

module.exports = {
  authUserModel,
  orderModel,
  driverModel,
  customerModel,
  roleModel,
  groupModel,
  permissionModel
};
