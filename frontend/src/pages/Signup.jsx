import {
    useContext,
    useState,
} from "react";

import { useNavigate } from "react-router-dom";

import api from "../utils/api";

import { AuthContext } from "../context/AuthContext";

const Signup = () => {
    const navigate = useNavigate();

    const { login } =
        useContext(AuthContext);

    const [step, setStep] =
        useState(1);

    const [form, setForm] =
        useState({
            username: "",
            email: "",
            password: "",
            otp: "",
        });

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            await api.post("/auth/signup", {
                username: form.username,
                email: form.email,
                password: form.password,
            });

            setStep(2);
        } catch (error) {
            const message = error?.response?.data?.message || error?.message || "Signup failed";
            alert(message);
            console.error("Signup error:", error);
        }
    };

    const verifyOTP = async () => {
        try {
            const { data } =
                await api.post(
                    "/auth/verify-signup",
                    {
                        email: form.email,
                        otp: form.otp,
                    }
                );

            login(data.user, data.token);

            navigate("/dashboard");
        } catch (error) {
            const message = error?.response?.data?.message || error?.message || "OTP verification failed";
            alert(message);
            console.error("OTP verification error:", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold mb-4">
                    Signup
                </h1>

                {step === 1 ? (
                    <form
                        onSubmit={
                            handleSignup
                        }
                        className="space-y-4"
                    >
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full border p-2 rounded"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    username:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full border p-2 rounded"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    email:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full border p-2 rounded"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    password:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <button className="w-full bg-blue-600 text-white py-2 rounded">
                            Sign Up
                        </button>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Enter OTP"
                            className="w-full border p-2 rounded"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    otp: e.target
                                        .value,
                                })
                            }
                        />

                        <button
                            onClick={
                                verifyOTP
                            }
                            className="w-full bg-green-600 text-white py-2 rounded"
                        >
                            Verify OTP
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Signup;