const joi = require("joi");
const { objectIdUtils } = require("../../utils");
function validateCreateOrder(data) {
  const schema = joi.object({
    customer: joi.string().custom(objectIdUtils).required().messages({
      "any.invalid": "Invalid Customer Id",
      "any.required": "Customer Id Is Required",
    }),

  });

  return schema.validate(data);
}

module.exports = {
  validateCreateOrder,

};
