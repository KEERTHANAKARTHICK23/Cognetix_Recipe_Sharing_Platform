import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const RecipeDetails = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/recipes/${id}`);
                setRecipe(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchRecipe();
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await axios.delete(`http://localhost:5000/api/recipes/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                });
                navigate('/');
            } catch (error) {
                console.error(error);
                alert('Error deleting recipe');
            }
        }
    };

    if (!recipe) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Header */}
            <div className="relative h-96 w-full bg-gray-900">
                {recipe.image ? (
                    <img
                        src={`http://localhost:5000/${recipe.image}`}
                        alt={recipe.title}
                        className="w-full h-full object-cover opacity-60"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gray-800">
                        No Image Available
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-gray-900 to-transparent">
                    <div className="container mx-auto">
                        <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide mb-4 inline-block">
                            {recipe.category}
                        </span>
                        <h1 className="text-5xl font-bold text-white mb-2">{recipe.title}</h1>
                        <div className="flex items-center text-gray-300 space-x-6">
                            <span className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                {recipe.author?.username}
                            </span>
                            <span className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                {recipe.cookingTime} mins
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 -mt-10 relative z-10">
                <div className="bg-white rounded-xl shadow-xl p-8 md:p-12">
                    <div className="flex justify-end mb-6">
                        {user && user._id === recipe.author?._id && (
                            <button
                                onClick={handleDelete}
                                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors flex items-center font-medium"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                Delete Recipe
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Ingredients */}
                        <div className="lg:col-span-1">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-orange-100 pb-2">Ingredients</h2>
                            <ul className="space-y-3">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index} className="flex items-start text-gray-700">
                                        <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        {ingredient}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Instructions */}
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-orange-100 pb-2">Instructions</h2>
                            <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
                                {recipe.instructions}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetails;
