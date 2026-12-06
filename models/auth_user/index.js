const mongoose = require("mongoose");
const {
  TYPES_OF_USERS,
  DEFAULT_TYPE_OF_USERS,
} = require("../../constants/auth_users");
const { required } = require("joi");
const authUserSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      unique: true,
      trim: true,
      required: true
    },
    password: { type: String },
    roles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "role",
      },
    ],
    userType: {
      type: String,
      enum: TYPES_OF_USERS,
      default: DEFAULT_TYPE_OF_USERS,
      required: true,
    },

    profile: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "userType",
    },
    tokenVersion: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const authUserModel = mongoose.model("auth_user", authUserSchema);

module.exports = authUserModel;
