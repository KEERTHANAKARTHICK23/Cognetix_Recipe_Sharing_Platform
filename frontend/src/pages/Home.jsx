import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
    const [recipes, setRecipes] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/recipes?search=${search}&category=${category}`);
                setRecipes(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchRecipes();
    }, [search, category]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-orange-500 text-white py-20 px-6 text-center shadow-lg">
                <h1 className="text-5xl font-extrabold mb-4 tracking-tight">Discover & Share Amazing Recipes</h1>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">Join our community of food lovers. Find your next favorite meal or share your own culinary masterpieces.</p>

                {/* Search & Filter Bar */}
                <div className="max-w-4xl mx-auto bg-white p-4 rounded-full shadow-xl flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
                    <input
                        type="text"
                        placeholder="Search for recipes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-grow p-3 px-6 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-400"
                    />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="p-3 px-6 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 bg-white cursor-pointer"
                    >
                        <option value="All">All Categories</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Snack">Snack</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            {/* Recipe Grid */}
            <div className="container mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-10 border-l-4 border-orange-500 pl-4">Latest Recipes</h2>

                {recipes.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-xl">No recipes found. Try adjusting your search or category.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {recipes.map((recipe) => (
                            <div key={recipe._id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
                                <div className="relative h-56 overflow-hidden flex-shrink-0">
                                    {recipe.image ? (
                                        <img
                                            src={`http://localhost:5000/${recipe.image}`}
                                            alt={recipe.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                            No Image
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase tracking-wide shadow-sm">
                                        {recipe.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">{recipe.title}</h3>
                                    <div className="flex justify-between items-center text-gray-500 text-sm mb-4 mt-auto">
                                        <span>By <span className="font-medium text-gray-700">{recipe.author?.username}</span></span>
                                        <span className="flex items-center">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            {recipe.cookingTime} mins
                                        </span>
                                    </div>
                                    <Link
                                        to={`/recipe/${recipe._id}`}
                                        className="block w-full text-center bg-gray-50 hover:bg-orange-500 text-gray-700 hover:text-white font-semibold py-3 rounded-xl transition-all duration-300 mt-2"
                                    >
                                        View Recipe
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
