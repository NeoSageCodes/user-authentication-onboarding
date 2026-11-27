const joi = require("joi");

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

const registerValidation = (req, res, next) => {
  const schema = joi.object({
    firstName: joi.string().trim().min(2).required().messages({
      "any.required": "First name is required.",
      "string.empty": "First name cannot be empty.",
      "string.base": "First name must be text.",
      "string.min": "First name must be at least 2 characters.",
    }),
    lastName: joi.string().trim().min(2).required().messages({
      "any.required": "Last name is required.",
      "string.empty": "Last name cannot be empty.",
      "string.base": "Last name must be text.",
      "string.min": "Last name must be at least 2 characters.",
    }),
    email: joi.string().trim().email().required().messages({
      "any.required": "Email is required.",
      "string.empty": "Email cannot be empty.",
      "string.email": "Please provide a valid email address.",
    }),
    password: joi.string().min(8).pattern(passwordPattern).required().messages({
      "any.required": "Password is required.",
      "string.empty": "Password cannot be empty.",
      "string.min": "Password must be at least 8 characters.",
      "string.pattern.base":
        "Password must have at least one uppercase letter, one lowercase letter and one number.",
    }),
    confirmPassword: joi
      .string()
      .valid(joi.ref("password"))
      .required()
      .messages({
        "any.required": "Confirm password is required.",
        "string.empty": "Confirm password cannot be empty.",
        "any.only": "Confirm password must match password.",
      }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

const verifyEmailValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required().messages({
      "any.required": "Email is required.",
      "string.empty": "Email cannot be empty.",
      "string.email": "Please provide a valid email address.",
    }),
    otp: joi.string().trim().length(6).required().messages({
      "any.required": "OTP is required.",
      "string.empty": "OTP cannot be empty.",
      "string.base": "OTP must be text.",
      "string.length": "OTP must be 6 characters.",
    }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

const loginValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required().messages({
      "any.required": "Email is required.",
      "string.empty": "Email cannot be empty.",
      "string.email": "Please provide a valid email address.",
    }),
    password: joi.string().required().messages({
      "any.required": "Password is required.",
      "string.empty": "Password cannot be empty.",
    }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

const forgotPasswordValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required().messages({
      "any.required": "Email is required.",
      "string.empty": "Email cannot be empty.",
      "string.email": "Please provide a valid email address.",
    }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

const resetPasswordValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required().messages({
      "any.required": "Email is required.",
      "string.empty": "Email cannot be empty.",
      "string.email": "Please provide a valid email address.",
    }),
    otp: joi.string().trim().length(6).required().messages({
      "any.required": "OTP is required.",
      "string.empty": "OTP cannot be empty.",
      "string.base": "OTP must be text.",
      "string.length": "OTP must be 6 characters.",
    }),
    newPassword: joi
      .string()
      .min(8)
      .pattern(passwordPattern)
      .required()
      .messages({
        "any.required": "New password is required.",
        "string.empty": "New password cannot be empty.",
        "string.min": "New password must be at least 8 characters.",
        "string.pattern.base":
          "New password must have at least one uppercase letter, one lowercase letter and one number.",
      }),
    confirmPassword: joi
      .string()
      .valid(joi.ref("newPassword"))
      .required()
      .messages({
        "any.required": "Confirm password is required.",
        "string.empty": "Confirm password cannot be empty.",
        "any.only": "Confirm password must match new password.",
      }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

const onboardingValidation = (req, res, next) => {
  const schema = joi.object({
    phoneNumber: joi
      .string()
      .trim()
      .pattern(/^\+?[0-9]{10,15}$/)
      .required()
      .messages({
        "any.required": "Phone number is required.",
        "string.empty": "Phone number cannot be empty.",
        "string.pattern.base": "Please provide a valid phone number.",
      }),
    gender: joi.string().trim().valid("Male", "Female").required().messages({
      "any.required": "Gender is required.",
      "string.empty": "Gender cannot be empty.",
      "any.only": "Gender must be Male or Female.",
    }),
    dateOfBirth: joi.date().iso().max("now").required().messages({
      "any.required": "Date of birth is required.",
      "date.base": "Please provide a valid date of birth.",
      "date.format": "Date of birth must use YYYY-MM-DD format.",
      "date.max": "Date of birth cannot be in the future.",
    }),
  });

  const { error } = schema.validate(req.body );

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

module.exports = {
  registerValidation,
  verifyEmailValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  onboardingValidation,
};
