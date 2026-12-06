const permissionModel = require("../../models/permission");

class PermissionRepository {
  async findByCodename(codename) {
    return permissionModel.findOne({ codename });
  }
}

module.exports = new PermissionRepository();
