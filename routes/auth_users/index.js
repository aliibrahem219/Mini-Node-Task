const authUsersRouter = require("express").Router();
const authUsersController = require("../../controllers/auth_users");


authUsersRouter.post("/login", authUsersController.login);

module.exports = authUsersRouter;
