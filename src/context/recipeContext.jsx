import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockRecipes } from '../data/mockData';

const RecipeContext = createContext();

export const useRecipes = () => {
    const context = useContext(RecipeContext);
    if (!context) {
        throw new Error('useRecipes must be used within a RecipeProvider');
    }
    return context;
};

export const RecipeProvider = ({ children }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load recipes from local storage or use mock data
    useEffect(() => {
        const storedRecipes = localStorage.getItem('recipenest_recipes');
        if (storedRecipes) {
            setRecipes(JSON.parse(storedRecipes));
        } else {
            // Initialize with mock data if no local storage exists
            setRecipes(mockRecipes);
            localStorage.setItem('recipenest_recipes', JSON.stringify(mockRecipes));
        }
        setLoading(false);
    }, []);

    // Save recipes to local storage whenever they change
    useEffect(() => {
        if (!loading) {
            localStorage.setItem('recipenest_recipes', JSON.stringify(recipes));
        }
    }, [recipes, loading]);

    const addRecipe = (recipeData) => {
        const newRecipe = {
            id: Date.now(),
            createdAt: new Date().toISOString(),
            ...recipeData
        };
        setRecipes(prevRecipes => [newRecipe, ...prevRecipes]);
        return { success: true, id: newRecipe.id };
    };

    const updateRecipe = (id, updatedData) => {
        setRecipes(prevRecipes =>
            prevRecipes.map(recipe =>
                recipe.id === id ? { ...recipe, ...updatedData } : recipe
            )
        );
        return { success: true };
    };

    const deleteRecipe = (id) => {
        setRecipes(prevRecipes => prevRecipes.filter(recipe => recipe.id !== id));
        return { success: true };
    };

    const getRecipe = (id) => {
        return recipes.find(recipe => recipe.id === id);
    };

    const value = {
        recipes,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        getRecipe,
        loading
    };

    return (
        <RecipeContext.Provider value={value}>
            {!loading && children}
        </RecipeContext.Provider>
    );
};
