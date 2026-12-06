const authUserModel = require("../../models/auth_user");
require("../../models/group");
require("../../models/permission");
class AuthUsersRepository {
  // (used in middleware)
  async findByIdWithRoles(id) {
    return await authUserModel
      .findById(id)
      .populate("profile")
      .populate({
        path: "roles",
        populate: {
          path: "groups",
          populate: {
            path: "permissions",
          },
        },
      });
  }
  async create(data, options = {}) {
    const docs = await authUserModel.create([data], options);

    return docs[0];
  }
  async findByUserName(userName, options = {}) {
    return await authUserModel
      .findOne({ userName: userName }, null, options)
      .populate("profile")
      .select("-password");
  }
  async findByUserNameWithPassword(userName) {
    return await authUserModel
      .findOne({ userName: userName })
      .populate("profile")

  }
  async findUserPermissions(userId) {
    return await authUserModel.findById(userId).populate({
      path: "roles",
      populate: { path: "permissions" },
    });
  }

}

module.exports = new AuthUsersRepository();
