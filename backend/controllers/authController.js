import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { generateOTP } from "../utils/otp.js";
import { sendOTPEmail } from "../utils/email.js";

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE,
        }
    );
};

export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({
            email,
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const otp = generateOTP();

        const user = new User({
            username,
            email,
            password,
            otp,
            otpExpiry:
                Date.now() + 15 * 60 * 1000,
        });

        await user.save();

        await sendOTPEmail(email, otp);

        res.status(200).json({
            message: "OTP sent successfully",
        });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};

export const verifySignup = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({
            email,
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (
            user.otp !== otp ||
            user.otpExpiry < Date.now()
        ) {
            return res.status(400).json({
                message: "Invalid or expired OTP",
            });
        }

        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        res.status(200).json({
            token: generateToken(user._id),
            user,
        });
    } catch (error) {
        console.error("VerifySignup error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};

export const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email,
        });

        if (
            !user ||
            !(await user.matchPassword(password))
        ) {
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }

        const otp = generateOTP();

        user.otp = otp;

        user.otpExpiry =
            Date.now() + 15 * 60 * 1000;

        await user.save();

        await sendOTPEmail(email, otp);

        res.status(200).json({
            message: "OTP sent",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const verifySignin = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({
            email,
        });

        if (
            !user ||
            user.otp !== otp ||
            user.otpExpiry < Date.now()
        ) {
            return res.status(400).json({
                message: "Invalid OTP",
            });
        }

        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        res.status(200).json({
            token: generateToken(user._id),
            user,
        });
    } catch (error) {
        console.error("VerifySignin error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};