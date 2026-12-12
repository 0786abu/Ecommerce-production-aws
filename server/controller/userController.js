import bcrypt from "bcrypt"
import User from "../model/userModel.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer"
import { Verification_Email_Template } from "../template/otp_tem.js";


export const Register = async (req, res) => {
    try {
        const { name, email, password, profile } = req.body;
        if (!name || !email || !password || !profile) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        };
        const otp_code = Math.floor(100000 + Math.random() * 900000);
        const otpExpiresAt = Date.now() + 1 * 60 * 1000;
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash, profile, otp_code, otpExpiresAt });
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            secure: true,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        })
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: 'Verify Your Email',
            html: Verification_Email_Template.replace("{verificationCode}", otp_code)
        }
        await transporter.sendMail(mailOptions)
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const VerifyOTP = async (req, res) => {
    try {
        const { otp } = req.body;
        if (!otp) {
            return res.status(400).json({
                success: false,
                message: 'OTP is required'
            });
        }
        const user = await User.findOne({ otp_code: otp });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid OTP'
            });
        }
        if (user.otpExpiresAt < Date.now()) {
            return res.status(401).json({
                success: false,
                message: 'OTP has expired',
            });
        }
        user.isVerified = true;
        user.otp_code = undefined;
        user.otpExpiresAt = undefined;
        await user.save();
        const token = await jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '10d' });
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            maxAge: 10 * 24 * 60 * 60 * 1000,
            sameSite: "none",
            path: "/",
        });
        res.status(200).json({
            success: true,
            message: 'OTP verified successfully',
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Resend_Email = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        const otp_code = Math.floor(100000 + Math.random() * 900000);
        const otpExpiresAt = Date.now() + 1 * 60 * 1000;
        user.otp_code = otp_code;
        user.otpExpiresAt = otpExpiresAt;
        await user.save();
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            secure: true,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        })
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: 'Verify Your Email',
            html: Verification_Email_Template.replace("{verificationCode}", otp_code)
        }
        await transporter.sendMail(mailOptions)
        const token = await jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '10d' });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 10 * 24 * 60 * 60 * 1000,
            path: "/",
        })
        res.status(200).json({
            success: true,
            message: 'Verification email resent successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }
        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        if (!user.password) {
            return res.status(500).json({
                success: false,
                message: 'Password not set for this user',
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }
        if (!user.isVerified === true) {
            return res.status(401).json({
                success: false,
                message: 'User is not verified'
            });
        }
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '10d' });
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            maxAge: 10 * 24 * 60 * 60 * 1000,
            sameSite: "none",
            path: "/",
        });
        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Logout = async (req, res) => {
    try {
        res.cookie("token", null, {
            expires: new Date(Date.now()),
            httpOnly: true,
            path: "/",
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        });
        res.status(200).json({
            success: true,
            message: 'User logged out successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Update_User = async (req, res) => {
    try {
        const { name, email, profile } = req.body;
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and profile are required'
            });
        }
        const user = await User.findByIdAndUpdate(req.user._id, { name, email, profile }, { new: true });
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '10d' });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 10 * 24 * 60 * 60 * 1000,
            path: "/",
        })
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export const Admin_Update_User = async (req, res) => {
    try {
        const { role } = req.body;
        if (!role) {
            return res.status(400).json({
                success: false,
                message: 'Role are required'
            });
        }
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const All_Users = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export const Delete_User = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Single_User = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
