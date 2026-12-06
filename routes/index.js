const authUsersRouter = require("./auth_users")
const ordersRouter = require("./orders");
const driversRouter = require("./drivers");
const customersRouter = require("./customers");
const { Router } = require("express");

const routes = Router();

routes.use("/auth-users", authUsersRouter);

routes.use("/orders", ordersRouter);

routes.use("/drivers", driversRouter);

routes.use("/customers", customersRouter);
module.exports = routes;
