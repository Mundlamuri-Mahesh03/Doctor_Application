import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import JWT from "jsonwebtoken";
import appointmentModel from "./../models/appointmentsModel.js";
import doctorModel from "../models/doctorModel.js";

export const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please Provide All fields",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = { name, email, password: hashedPassword };
    const newUser = new userModel(userData);
    const user = await newUser.save();

    res.status(201).send({
      success: true,
      message: "Register Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};

// login

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please add email or password",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user?.password);
    if (!isMatch) {
      return res.status(402).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // Token
    const token = JWT.sign({ id: user?._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });
    user.password = undefined;
    res.status(200).send({
      success: true,
      message: "Login Successfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};

// Update user details

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "User Id Not Found",
      });
    }

    const { name, phone, dob, image, gender, address } = req.body;

    const photoToBase64 = req.file && req.file.buffer.toString("base64");

    const user = await userModel.findByIdAndUpdate(
      id,
      { $set: { name, dob, address, phone, gender, image: photoToBase64 } },
      { returnOriginal: false }
    );

    res.status(200).send({
      success: true,
      message: "Profile Updated Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong in update user API",
      error,
    });
  }
};

// Password reset

export const updatePassword = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    // req body
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).send({
        success: false,
        message: "Please Provide old and new Password",
      });
    }
    // find user
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    // check old password

    const isMatch = await bcrypt.compare(oldPassword, user?.password);
    if (!isMatch) {
      return res.status(401).send({
        success: false,
        message: "Incorrect Old Password",
      });
    }

    // Hashing

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    // update user
    user.password = hashedPassword;
    await user.save();

    res.status(200).send({
      success: true,
      message: "Password Updated Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Update password Request",
      error,
    });
  }
};

// get all users

export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find({});

    res.status(200).send({
      success: true,
      message: "All Users",
      totalCount: users.length,
      users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get all users API",
      error,
    });
  }
};

//Get Users Details & Appointment Details

export const getUsersDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(404).send({
        success: false,
        message: "Please provide user id",
      });
    }

    const user = await userModel.findById(id);

    if (!user) {
      res.status(404).send({
        success: false,
        message: "No user found with this user Id",
      });
    }
    // Appointment

    const appointments = await appointmentModel.find({ userId: user?.id });

    res.status(200).send({
      success: true,
      message: "Details Fetched Successfully",
      user,
      appointments,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get users API",
      error,
    });
  }
};

//Get Stats

export const getStats = async (req, res) => {
  try {
    const users = await userModel.find({});
    const doctors = await doctorModel.find({});
    const appointments = await appointmentModel.aggregate([
      {
        $group: { _id: null, totalEarning: { $sum: { $toDouble: "$amount" } } },
      },
    ]);

    const total = appointments.length > 0 ? appointments[0].totalEarning : 0;

    res.status(200).send({
      success: true,
      message: "All stats",
      stats: {
        totalUsers: users.length,
        totalDoctors: doctors.length,
        totalEarning: total,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get all stats API",
      error,
    });
  }
};
