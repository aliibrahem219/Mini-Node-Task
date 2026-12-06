const bcrypt = require("bcryptjs");

async function hash(text) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(text, salt);
}

async function compare(plain, hashed) {
  return await bcrypt.compare(plain, hashed);
}

module.exports = {
  hash,
  compare,
};
