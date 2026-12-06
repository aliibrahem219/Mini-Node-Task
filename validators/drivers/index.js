const joi = require("joi");
function validateCreateDriver(data) {
  const schema = joi.object({
    firstName: joi.string().trim().min(2).max(100).required().messages({
      "string.base": "First Name Must Be A String",
      "string.empty": "First Name Is Required",
      "string.min": "First Name Must Be At Least 2 Characters",
      "string.max": "First Name Must Be At Most 100 Characters",
      "any.required": "First Name Is Required",
    }),
    lastName: joi.string().trim().min(2).max(100).required().messages({
      "string.empty": "Last Name Is Required",
      "string.min": "Last Name Must Be At Least 2 Characters",
      "string.max": "Last Name Must Be At Most 100 Characters",
      "any.required": "Last Name Is Required",
      "string.base": "Last Name Must Be A String",
    }),
    userName: joi.string().trim().min(2).max(20).required().messages({
      "string.empty": "User Name Is Required",
      "string.min": "User Name Must Be At Least 2 Characters",
      "string.max": "User Name Must Be At Most 20 Characters",
      "any.required": "User Name Is Required",
      "string.base": "User Name Must Be A String",
    }),
    userType: joi
      .string()
      .valid("driver")
      .default("driver")
      .required()
      .messages({
        "any.only": "Invalid User Type",
      }),

    password: joi
      .string()
      .min(4)
      .max(30)
      .pattern(/[a-z]/)
      .pattern(/[A-Z]/)
      .pattern(/[0-9]/)
      .pattern(/[^a-zA-Z0-9]/)
      .required()
      .messages({
        "string.min": "Password Must Be At Least 4 Characters",
        "string.max": "Password Must Be At Most 30 Characters",
        "string.pattern.base":
          "Password Must Contain Uppercase, Lowercase, Number And Symbol",
        "any.required": "Password Is Required",
      }),
  });
  return schema.validate(data);
}

function validateUpdateDriverLocation(data) {
  const locationSchema = joi.object({
    type: joi.string().valid("Point").required(),

    coordinates: joi
      .array()
      .length(2)
      .items(joi.number().required())
      .required()
      .messages({
        "array.length":
          "Coordinates must contain exactly [longitude, latitude]",
        "any.required": "Coordinates are required",
      }),

    address: joi.string().min(3).required().messages({
      "string.min": "Address must be at least 3 characters",
      "any.required": "Address is required",
    }),
  });
  const schema = joi.object({
    location: locationSchema.required().messages({
      "any.required": "Location Is Required",
    }),
  });

  return schema.validate(data);
}


module.exports = {
  validateCreateDriver,
  validateUpdateDriverLocation,
};
