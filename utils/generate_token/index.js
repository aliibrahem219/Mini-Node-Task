const jwt = require("jsonwebtoken");
async function generateToken(userId, tokenVersion, userName) {
  const token = jwt.sign(
    {
      id: userId,
      tokenVersion: tokenVersion,
      userName: userName,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
  return token;
}


module.exports = { generateToken };
