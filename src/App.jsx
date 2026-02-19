import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/recipeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ChefsList from './pages/ChefsList';
import ChefProfile from './pages/ChefProfile';
import RecipePortfolio from './pages/RecipePortfolio';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProfileManagement from './pages/ProfileManagement';
import RecipeManagement from './pages/RecipeManagement';
import ProtectedRoute from './components/ProtectedRoute';
import AddRecipe from './pages/AddRecipe';
import Settings from './pages/Settings';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <RecipeProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chefs" element={<ChefsList />} />
            <Route path="/chef/:id" element={<ChefProfile />} />
            <Route path="/recipes" element={<RecipePortfolio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/recipes/new" element={
              <ProtectedRoute>
                <AddRecipe />
              </ProtectedRoute>
            } />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/profile" element={
              <ProtectedRoute>
                <ProfileManagement />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/recipes" element={
              <ProtectedRoute>
                <RecipeManagement />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />
          </Routes>
        </RecipeProvider>
      </main>
      <Footer />
    </div>
  );
}

export default App;
