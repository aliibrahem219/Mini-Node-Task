const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
    address: {
      type: String,
    },
  },
  { _id: false },
);

locationSchema.index({ coordinates: "2dsphere" });

module.exports = locationSchema;
