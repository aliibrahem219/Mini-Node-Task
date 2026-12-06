module.exports = (permission) => {
  return (req, res, next) => {
    if (!req.user.permissions.includes(permission.trim())) {
      return res.status(403).json({
        message:
          "Permission Denied , You Don't Have This Permission !!",

      });
    }
    next();
  };
};
