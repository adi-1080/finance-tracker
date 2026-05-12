import { useNavigate } from "react-router-dom";

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left side - Description */}
                    <div className="text-white">
                        <h1 className="text-5xl font-bold mb-6">
                            Finance Tracker
                        </h1>
                        <p className="text-xl mb-4 text-blue-100">
                            Take control of your finances with our intuitive expense and income tracking application.
                        </p>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-400 text-white">
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold">Track Expenses & Income</h3>
                                    <p className="text-blue-100">Easily record and categorize your transactions</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-400 text-white">
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold">Detailed Analytics</h3>
                                    <p className="text-blue-100">Visualize your spending patterns and trends</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-400 text-white">
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold">Secure & Private</h3>
                                    <p className="text-blue-100">Your data is encrypted and protected</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-blue-100">
                            Start managing your money better today. It takes just a minute to get started.
                        </p>
                    </div>

                    {/* Right side - Auth Buttons */}
                    <div className="bg-white rounded-lg shadow-2xl p-8">
                        <div className="space-y-6">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                                    Welcome Back
                                </h2>
                                <p className="text-gray-600">
                                    Manage your finances with ease
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/signup")}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105"
                            >
                                Create Account
                            </button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">
                                        OR
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate("/signin")}
                                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition duration-200 border border-gray-300"
                            >
                                Already have an account?
                            </button>

                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <p className="text-center text-gray-600 text-sm">
                                    By signing up, you agree to our
                                </p>
                                <p className="text-center text-sm mt-2">
                                    <a href="#" className="text-blue-600 hover:text-blue-800">
                                        Terms of Service
                                    </a>
                                    {" "}and{" "}
                                    <a href="#" className="text-blue-600 hover:text-blue-800">
                                        Privacy Policy
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
