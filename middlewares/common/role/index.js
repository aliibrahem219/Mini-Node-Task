module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.some((r) => req.user.roles.includes(r))) {
      return res.status(403).json({
        message: "Role not allowed",
      });
    }
    next();
  };
};
