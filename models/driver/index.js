const mongoose = require("../../database");

const locationSchema = require("../location");

const driverSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    authUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "auth_user",
      unique: true,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    balance: {
      type: Number,
      default: 0,
    },
    driverLocation: {
      type: locationSchema,
    },
  },
  {
    timestamps: true,

  },
);



driverSchema.index({ driverLocation: "2dsphere" });
const driverModel = mongoose.model("driver", driverSchema);

module.exports = driverModel;
