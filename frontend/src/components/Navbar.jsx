import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-orange-600 tracking-wide hover:text-orange-700 transition-colors">
                    CookShare
                </Link>
                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-gray-600 hover:text-orange-600 font-medium transition-colors">
                        Home
                    </Link>
                    {user ? (
                        <>
                            <Link to="/create-recipe" className="text-gray-600 hover:text-orange-600 font-medium transition-colors">
                                Create Recipe
                            </Link>
                            <div className="flex items-center space-x-4 ml-4">
                                <span className="text-gray-500 text-sm">Welcome, {user.username}</span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition-all shadow-sm hover:shadow-md font-medium"
                                >
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-orange-600 font-medium transition-colors">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition-all shadow-sm hover:shadow-md font-medium"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
