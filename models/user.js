const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNumber: {type: String, required: true, default: null},
    dateOfBirth: {type: String, required: true, default: null},
    gender: {type: String, enum: ['Male', 'Female'], required: true, default: null},
    profilePicture: {imageUrl: {type: String}, imageId: {type: String},},
    isEmailVerified: { type: Boolean, default: false },
    otp: { type: String },
  },
  {
    timestamps: true,
  },
);

exports.User = mongoose.model("Users", userSchema);
