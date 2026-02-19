import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, User, BookOpen, Settings, Plus, Edit2, Trash2 } from 'lucide-react';
import RecipeForm from '../components/RecipeForm';
import { useRecipes } from '../context/recipeContext';

const RecipeManagement = () => {
  const { recipes, updateRecipe, deleteRecipe, addRecipe } = useRecipes();
  const [isEditing, setIsEditing] = useState(false);
  const [currentRecipe, setCurrentRecipe] = useState(null);

  const handleAddRecipe = () => {
    setCurrentRecipe(null);
    setIsEditing(true);
  };

  const handleEditRecipe = (recipe) => {
    setCurrentRecipe(recipe);
    setIsEditing(true);
  };

  const handleDeleteRecipe = (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      deleteRecipe(id);
    }
  };

  const handleFormSubmit = (formData) => {
    if (currentRecipe) {
      // Update existing
      updateRecipe(currentRecipe.id, formData);
    } else {
      // Add new
      addRecipe({
        chefId: 1, // Mock user ID
        ...formData
      });
    }
    setIsEditing(false);
  };

  const menuItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { path: '/dashboard/profile', icon: <User size={20} />, label: 'My Profile' },
    { path: '/dashboard/recipes', icon: <BookOpen size={20} />, label: 'My Recipes' },
    { path: '/dashboard/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  if (isEditing) {
    return (
      <div className="dashboard-layout">
        <div className="container">
          <RecipeForm
            recipe={currentRecipe}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsEditing(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <div className="container">
        <div className="dashboard-grid">
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <div className="user-brief">
              <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=200&h=200&fit=crop" alt="Profile" className="user-avatar" />
              <div className="user-info">
                <h3>Chef Demo</h3>
                <p>Manage Recipes</p>
              </div>
            </div>

            <nav className="dashboard-nav">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${item.path === '/dashboard/recipes' ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="dashboard-content">
            <div className="page-header">
              <h1 className="page-title">My Recipes</h1>
              <button onClick={handleAddRecipe} className="btn btn-primary">
                <Plus size={20} /> Add New Recipe
              </button>
            </div>

            <div className="recipes-list">
              {recipes.length > 0 ? (
                recipes.map(recipe => (
                  <div key={recipe.id} className="recipe-list-item">
                    <div className="recipe-thumb">
                      <img src={recipe.image} alt={recipe.title} />
                    </div>
                    <div className="recipe-info">
                      <h3>{recipe.title}</h3>
                      <div className="recipe-meta">
                        <span className={`badge badge-${recipe.difficulty.toLowerCase()}`}>
                          {recipe.difficulty}
                        </span>
                        <span>{recipe.category}</span>
                        <span>{recipe.prepTime}</span>
                      </div>
                    </div>
                    <div className="recipe-actions">
                      <button
                        onClick={() => handleEditRecipe(recipe)}
                        className="action-btn edit"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteRecipe(recipe.id)}
                        className="action-btn delete"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <BookOpen size={48} />
                  <h3>No Recipes Yet</h3>
                  <p>Start building your portfolio by adding your first recipe.</p>
                  <button onClick={handleAddRecipe} className="btn btn-outline mt-md">
                    Add Recipe
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <style jsx>{`
        .dashboard-layout {
          min-height: calc(100vh - 200px);
          padding: var(--spacing-2xl) 0;
          background: var(--color-light-gray);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: var(--spacing-xl);
        }

        /* Sidebar Styles */
        .dashboard-sidebar {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-xl);
          box-shadow: var(--shadow-sm);
          height: fit-content;
        }

        .user-brief {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-xl);
          padding-bottom: var(--spacing-lg);
          border-bottom: 1px solid var(--color-light-gray);
        }

        .user-avatar {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-full);
          object-fit: cover;
        }

        .user-info h3 {
          font-size: var(--font-size-base);
          margin: 0;
          color: var(--color-dark);
        }

        .user-info p {
          font-size: var(--font-size-xs);
          color: var(--color-gray);
          margin: 0;
        }

        .dashboard-nav {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          color: var(--color-gray);
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .nav-item:hover,
        .nav-item.active {
          background: var(--color-cream);
          color: var(--color-primary);
          font-weight: 500;
        }

        /* Content Styles */
        .dashboard-content {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-2xl);
          box-shadow: var(--shadow-sm);
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-xl);
        }

        .recipes-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .recipe-list-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          border: 1px solid var(--color-light-gray);
          border-radius: var(--radius-lg);
          transition: all var(--transition-fast);
        }

        .recipe-list-item:hover {
          border-color: var(--color-primary-light);
          background: var(--color-light-gray);
        }

        .recipe-thumb {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .recipe-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .recipe-info {
          flex: 1;
        }

        .recipe-info h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-xs);
          color: var(--color-dark);
        }

        .recipe-meta {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          font-size: var(--font-size-sm);
          color: var(--color-gray);
        }

        .badge {
          padding: 2px 8px;
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
        }

        .badge-easy { background: #DCFCE7; color: #166534; }
        .badge-medium { background: #FEF3C7; color: #92400E; }
        .badge-hard { background: #FEE2E2; color: #991B1B; }

        .recipe-actions {
          display: flex;
          gap: var(--spacing-sm);
        }

        .action-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .action-btn.edit {
          background: var(--color-light-gray);
          color: var(--color-dark);
        }

        .action-btn.edit:hover {
          background: var(--color-primary-light);
          color: var(--color-primary);
        }

        .action-btn.delete {
          background: #FEE2E2;
          color: #991B1B;
        }

        .action-btn.delete:hover {
          background: #EF4444;
          color: #FFFFFF;
        }

        .empty-state {
          text-align: center;
          padding: var(--spacing-4xl);
          color: var(--color-gray);
        }

        .empty-state h3 {
          margin-top: var(--spacing-md);
          margin-bottom: var(--spacing-xs);
          color: var(--color-dark);
        }

        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-sidebar {
            display: none;
          }

          .recipe-list-item {
            flex-direction: column;
            align-items: flex-start;
          }

          .recipe-thumb {
            width: 100%;
            height: 150px;
          }

          .recipe-actions {
            width: 100%;
            justify-content: flex-end;
          }
        }
      `}</style>
    </div>
  );
};

export default RecipeManagement;
