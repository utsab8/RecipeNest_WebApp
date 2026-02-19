import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

import { useRecipes } from '../context/recipeContext';

const AddRecipe = () => {
    const navigate = useNavigate();
    const { addRecipe } = useRecipes();

    const handleSave = (recipeData) => {
        // Mock save functionality
        console.log('Saving recipe:', recipeData);

        addRecipe({
            author: 'Current User', // Mock user
            ...recipeData
        });

        // Simulate network delay then redirect
        setTimeout(() => {
            navigate('/dashboard/recipes');
        }, 800);
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <motion.div
            className="add-recipe-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
        >
            <div className="container">
                <button onClick={handleCancel} className="back-btn">
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>

                <div className="page-header text-center">
                    <h1>Share Your Culinary Masterpiece</h1>
                    <p>Create a new recipe to inspire food lovers around the world.</p>
                </div>

                <RecipeForm onSubmit={handleSave} onCancel={handleCancel} />
            </div>

            <style jsx>{`
                .add-recipe-page {
                    padding: var(--spacing-2xl) 0;
                    min-height: 100vh;
                    background-color: #F9FAFB;
                    background-image: radial-gradient(#E5E7EB 1px, transparent 1px);
                    background-size: 24px 24px;
                }

                .back-btn {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    background: none;
                    border: none;
                    color: var(--color-gray);
                    font-weight: 500;
                    cursor: pointer;
                    margin-bottom: var(--spacing-xl);
                    transition: color 0.2s;
                }

                .back-btn:hover {
                    color: var(--color-primary);
                }

                .page-header {
                    margin-bottom: var(--spacing-3xl);
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .page-header h1 {
                    font-size: 2.5rem;
                    color: var(--color-dark);
                    margin-bottom: var(--spacing-sm);
                    font-weight: 800;
                }

                .page-header p {
                    color: var(--color-gray);
                    font-size: 1.1rem;
                }
            `}</style>
        </motion.div>
    );
};

export default AddRecipe;
