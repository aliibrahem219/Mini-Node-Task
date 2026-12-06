const mongoose = require("../../database");

const locationSchema = require("../location");
const customerSchema = new mongoose.Schema(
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
            //required: true,
            unique: true,
        },
        customerLocation: {
            type: locationSchema,
        },

    },
    {
        timestamps: true,

    },
);


const customerModel = mongoose.model("customer", customerSchema);

module.exports = customerModel;
