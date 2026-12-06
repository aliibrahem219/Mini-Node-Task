const authUsersRepository = require("../../repositiories/auth_users");
const { hashingUtils, generateTokenUtils } = require("../../utils");
const redisClient = require("../../helpers/redis");


class AuthUsersService {
  // login user (driver or customer)
  async loginUser(userData) {
    const user = await authUsersRepository.findByUserNameWithPassword(
      userData.userName,
    );

    if (!user) {

      throw new Error("Invalid Credintails !!");
    }
    const isMatchedPassword = await hashingUtils.compare(
      userData.password,
      user.password,
    );
    if (!isMatchedPassword) {
      throw new Error("Invalid Credintails !!");
    }

    user.tokenVersion += 1;
    await user.save();

    const token = await generateTokenUtils.generateToken(
      user._id,
      user.tokenVersion,
      user.userName,
    );
    const cacheKey = `user:profile:${user._id}`;
    await redisClient.del(cacheKey);

    user.password = undefined;
    return { user, token };
  }
}

module.exports = new AuthUsersService();
