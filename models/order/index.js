const mongoose = require("mongoose");

const {
  STATUS_OF_ORDER,
  DEFAULT_STATUS,

} = require("../../constants/orders");
const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "customer",
      required: true,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "driver",
    },
    status: {
      type: String,
      enum: STATUS_OF_ORDER,
      default: DEFAULT_STATUS,
    },
    pathPolyline: String
  },

  { timestamps: true },
);

const orderModel = mongoose.model("order", orderSchema);

module.exports = orderModel;
