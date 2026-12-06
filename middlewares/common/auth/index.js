const jwt = require("jsonwebtoken");
const authUsersRepository = require("../../../repositiories/auth_users");
const redisClient = require("../../../helpers/redis");
module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const cacheKey = `user:profile:${decoded.id}`;
    let cachedData = await redisClient.get(cacheKey);

    let userData;
    if (cachedData) {
      userData = JSON.parse(cachedData);
    } else {
      const user = await authUsersRepository.findByIdWithRoles(decoded.id);
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const permissions = new Set();

      user.roles.forEach((role) => {
        role.groups.forEach((group) => {
          group.permissions.forEach((p) => {
            permissions.add(p.codename);
          });
        });
      });

      userData = {
        id: user._id.toString(),
        roles: user.roles.map((r) => r.name),
        permissions: Array.from(permissions),
        userType: user.userType,
        profile: user.profile,
        tokenVersion: user.tokenVersion,
      };


      await redisClient.set(cacheKey, JSON.stringify(userData), {
        EX: 86400,
      });
    }

    if (userData.tokenVersion !== decoded.tokenVersion) {
      return res.status(401).json({
        message: "Session expired. Logged in from another device.",
      });
    }


    req.user = userData;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
