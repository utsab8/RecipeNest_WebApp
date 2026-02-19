import React, { useState } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { mockRecipes } from '../data/mockData';
import RecipeCard from '../components/RecipeCard';

const RecipePortfolio = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('newest');

    // Get unique categories
    const categories = ['All', ...new Set(mockRecipes.map(recipe => recipe.category))];

    // Filter and sort recipes
    const filteredRecipes = mockRecipes
        .filter(recipe => {
            const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
            if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
            if (sortBy === 'prepTime') return parseInt(a.prepTime) - parseInt(b.prepTime);
            return 0;
        });

    return (
        <div className="portfolio-page">
            {/* Hero Section */}
            <section className="portfolio-hero">
                <div className="container">
                    <h1 className="page-title">Explore Recipes</h1>
                    <p className="page-subtitle">
                        Discover a world of flavors created by our expert chefs
                    </p>
                </div>
            </section>

            {/* Controls Section */}
            <section className="controls-section">
                <div className="container">
                    <div className="controls-wrapper">
                        {/* Search */}
                        <div className="search-control">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search recipes..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        {/* Filters */}
                        <div className="filters-control">
                            <div className="filter-group">
                                <Filter size={18} className="filter-icon" />
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="filter-select"
                                >
                                    {categories.map(category => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <span className="sort-label">Sort by:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                    <option value="prepTime">Prep Time</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recipes Grid */}
            <section className="recipes-section section">
                <div className="container">
                    <div className="results-header">
                        <h3>
                            <BookOpen size={20} className="inline-icon" />
                            {filteredRecipes.length} Recipes Found
                        </h3>
                    </div>

                    <div className="recipes-grid">
                        {filteredRecipes.length > 0 ? (
                            filteredRecipes.map(recipe => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))
                        ) : (
                            <div className="no-results">
                                <p>No recipes found matching your criteria.</p>
                                <button
                                    className="btn btn-primary mt-md"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setSelectedCategory('All');
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <style jsx>{`
        .portfolio-page {
          min-height: 100vh;
          background: var(--color-light-gray);
        }

        .portfolio-hero {
          background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-secondary) 100%);
          color: var(--color-white);
          padding: var(--spacing-3xl) 0;
          text-align: center;
        }

        .page-title {
          font-size: var(--font-size-5xl);
          margin-bottom: var(--spacing-sm);
        }

        .page-subtitle {
          font-size: var(--font-size-xl);
          opacity: 0.9;
        }

        .controls-section {
          background: var(--color-white);
          padding: var(--spacing-lg) 0;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 70px; /* Adjust based on header height */
          z-index: 900;
        }

        .controls-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--spacing-xl);
          flex-wrap: wrap;
        }

        .search-control {
          flex: 1;
          min-width: 300px;
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: var(--spacing-md);
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-gray);
        }

        .search-input {
          width: 100%;
          padding: var(--spacing-md) var(--spacing-md) var(--spacing-md) calc(var(--spacing-md) * 3);
          border: 2px solid var(--color-light-gray);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-base);
          transition: all var(--transition-fast);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .filters-control {
          display: flex;
          gap: var(--spacing-lg);
          align-items: center;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .filter-select {
          padding: var(--spacing-sm) var(--spacing-md);
          border: 1px solid var(--color-gray);
          border-radius: var(--radius-md);
          background: var(--color-white);
          cursor: pointer;
        }

        .results-header {
          margin-bottom: var(--spacing-xl);
          color: var(--color-dark);
        }

        .inline-icon {
          margin-right: var(--spacing-sm);
          vertical-align: middle;
        }

        .recipes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--spacing-xl);
        }

        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: var(--spacing-4xl);
          color: var(--color-gray);
        }

        @media (max-width: 768px) {
          .controls-wrapper {
            flex-direction: column;
            align-items: stretch;
          }

          .filters-control {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
        </div>
    );
};

export default RecipePortfolio;
