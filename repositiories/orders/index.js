const orderModel = require("../../models/order");
class OrdersRepository {
  async create(data) {
    return await orderModel.create(data);
  }
  async findById(id) {
    return await orderModel.findById(id);
  }
  async findOne(id, query) {
    return await orderModel.findOne(id, query);
  }
  async findByIdForTraking(id) {
    return orderModel
      .findById(id)

  }
  async updateById(id, updateData) {
    return await orderModel.findByIdAndUpdate(id, updateData, {
      new: true,

    });
  }
}

module.exports = new OrdersRepository();
