const { User } = require("../models/user");
const bcrypt = require("bcrypt");
const otp_generator = require("otp-generator");
const { sendEmail } = require("../utils/email");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      return res.status(400).json({
        message: `User with Email: ${email} already exist`,
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Password and Confirm Password must match",
      });
    }

    const saltedRounds = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, saltedRounds);
    const otp = otp_generator(5, { specialChars: false });

    const data = {
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      otp,
    };

    const newUser = await userModel.create(data);

    const emailContent = {
      name: newUser.fullName,
      email: newUser.email,
      subject: "Welcome to Sage Academy",
      htmlContent: `<html><head></head><body><p>Hello ${newUser.fullName},</p><p>We are happy to have you with us. Please use the OTP below to verify your email.<br> ${otp} </p></body></html>`,
    };

    await sendEmail(emailContent);

    res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    user.isEmailVerified = true;
    user.otp = null;

    await user.save();

    res.status(200).json({
      message: "Account Verification Successful",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        message:
          "User not verified. Please check your email for the OTP sent to you",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "30mins" },
    );

    res.status(200).json({
      message: "Login successful",
      data: user,
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email: email.toLowerCase() });

    const otp = otp_generator.generate(6, {
      lowerCaseAlphabets: false,
      upperCaseAlphabets: false,
      specialChars: false,
    });

    const emailContent = {
      subject: "Password reset",
      email,
      name: user.fullName,
      htmlContent: `<html><head></head><body><p>Hello ${newUser.fullName},</p><p>Password reset link was initialised, below is your OTP. If you didn't initiate this request, please pay it no heed.<br> ${otp} </p></body></html>`,
    };

    user.otp = otp;
    await sendEmail(emailContent);
    await user.save();

    res.status(200).json({
      message:
        "The OTP has been sent to your email. Please check and send back",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;
    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.otp !== otp) {
      return res.status(401).json({
        message: "Invalid OTP",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "Confirm Password does not match",
      });
    }

    const saltedRounds = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, saltedRounds);
    user.password = hashedPassword;
    user.otp = null;
    await user.save();

    res.status(200).json({
      message: "Password reset successful",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.userOnboarding = async (req, res) => {
  try {
    const { phoneNumber, gender, dateOfBirth, profilePicture } = req.body;
    const { id } = req.user;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        message:
          "User not verified. Please check your email for the OTP sent to you",
      });
    }

    const data = {
      phoneNumber,
      gender,
      dateOfBirth,
      profilePicture,
      isOnboarded: true
    };

    const updatedUser = await User.findByIdAndUpdate(id, data, { new: true });

    res.status(200).json({
      message: "Onboarding successful",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.userProfile = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        message:
          "User not verified. Please check your email for the OTP sent to you",
      });
    }

    const data = {
      firstName,
      phoneNumber,
      gender,
      dateOfBirth,
      profilePicture,
      isOnboarded,
      isEmailVerified,
    };

    res.status(200).json({
      message: "User information found",
      data: data
    })


  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.resetPassword = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};