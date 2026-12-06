const authUsersService = require("../../services/auth_users");
// Login User
// method : POST
// API : auth/login
// state : public
const login = async (req, res) => {
  try {
    const user = await authUsersService.loginUser(req.body);

    res.status(200).json({
      message: "Login Successfully !!",
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login
};
