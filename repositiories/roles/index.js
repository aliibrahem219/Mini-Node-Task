const roleModel = require("../../models/role");

class RolesRepository {

  async findByName(roleName, options = {}) {
    return await roleModel.findOne({ name: roleName }, null, options);
  }
}

module.exports = new RolesRepository();
