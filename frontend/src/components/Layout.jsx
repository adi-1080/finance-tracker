import {
    Link,
    useNavigate,
} from "react-router-dom";

const Layout = ({ children }) => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();

        navigate("/signin");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-md p-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    Finance Tracker
                </h1>

                <nav className="flex gap-4">
                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/profile">
                        Profile
                    </Link>

                    <button
                        onClick={logout}
                        className="text-red-500"
                    >
                        Logout
                    </button>
                </nav>
            </header>

            <main className="p-4">
                {children}
            </main>
        </div>
    );
};

export default Layout;