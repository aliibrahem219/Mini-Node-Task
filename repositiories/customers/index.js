const customerModel = require("../../models/customer");

class CustomersRepository {

  async create(data, options = {}) {
    const docs = await customerModel.create([data], options);
    return docs[0];
  }

  async findById(id, options = {}) {
    return await customerModel
      .findById(id, null, options)
      .select("-password")
      .populate({
        path: "authUser",
        select: "-password",
      })
  }
  async updateById(id, updateData) {
    return await customerModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .select("-password")
      .select("authUser");
  }
}

module.exports = new CustomersRepository();
