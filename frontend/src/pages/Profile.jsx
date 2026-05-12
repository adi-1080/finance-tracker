import { useContext } from "react";

import Layout from "../components/Layout";

import { AuthContext } from "../context/AuthContext";

const Profile = () => {
    const { user } =
        useContext(AuthContext);

    return (
        <Layout>
            <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
                <h1 className="text-2xl font-bold mb-4">
                    Profile
                </h1>

                <div className="space-y-4">
                    <div>
                        <p className="text-gray-500">
                            Username
                        </p>

                        <h2 className="font-semibold">
                            {user?.username}
                        </h2>
                    </div>

                    <div>
                        <p className="text-gray-500">
                            Email
                        </p>

                        <h2 className="font-semibold">
                            {user?.email}
                        </h2>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;