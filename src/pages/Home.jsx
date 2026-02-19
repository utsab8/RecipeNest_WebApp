import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Users, BookOpen, TrendingUp, ArrowRight, Star } from 'lucide-react';
import { mockChefs, mockRecipes } from '../data/mockData';
import heroImage from '../assets/hero_image.png';

const Home = () => {
  const featuredChefs = mockChefs.slice(0, 3);
  const featuredRecipes = mockRecipes.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <Star size={16} className="text-accent" />
                <span>#1 Culinary Community</span>
              </div>

              <h1 className="hero-title">
                Master the Art of <span className="text-primary">Fine Dining</span>
                <br />at Home
              </h1>

              <p className="hero-subtitle">
                Join RecipeNest to connect with world-class chefs, discover secret family recipes, and elevate your culinary skills to professional levels.
              </p>

              <div className="hero-buttons">
                <Link to="/chefs" className="btn btn-primary btn-lg">
                  <Users size={20} />
                  Find Chefs
                </Link>
                <Link to="/recipes" className="btn btn-outline-light btn-lg">
                  <BookOpen size={20} />
                  Browse Recipes
                </Link>
              </div>

              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Expert Chefs</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                  <span className="stat-number">10k+</span>
                  <span className="stat-label">Recipes</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                  <span className="stat-number">2M+</span>
                  <span className="stat-label">Happy Foodies</span>
                </div>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <div className="image-blob">
                <img src={heroImage} alt="Fine Dining Art" className="hero-img" />
              </div>
              <div className="floating-card top-right">
                <div className="card-icon">🔥</div>
                <div className="card-text">
                  <strong>Trending</strong>
                  <span>Steak & Wine</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Choose RecipeNest?</h2>
            <p className="section-subtitle-text">We're more than just a recipe site. We're a community.</p>
          </div>

          <div className="features-grid">
            {[
              { icon: <ChefHat size={40} />, title: "Expert Chefs", desc: "Learn from professional chefs with years of culinary experience" },
              { icon: <BookOpen size={40} />, title: "Diverse Recipes", desc: "Discover recipes from various cuisines and cooking styles" },
              { icon: <Users size={40} />, title: "Vibrant Community", desc: "Connect with chefs and fellow food enthusiasts worldwide" },
              { icon: <TrendingUp size={40} />, title: "Easy to Follow", desc: "Step-by-step instructions that anyone can follow perfectly" }
            ].map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Chefs */}
      <section className="featured-chefs section bg-cream">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <h2 className="section-title">Featured Chefs</h2>
              <p className="section-desc">Meet the masters behind the flavors</p>
            </div>
            <div>
              <Link to="/chefs" className="view-all-link">
                View All Chefs <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="chefs-grid">
            {featuredChefs.map((chef, index) => (
              <div key={chef.id}>
                <Link to={`/chef/${chef.id}`} className="chef-card">
                  <div className="chef-card-image">
                    <img src={chef.image} alt={chef.name} />
                  </div>
                  <div className="chef-card-content">
                    <h3>{chef.name}</h3>
                    <p className="specialty">{chef.specialty}</p>
                    <div className="chef-stats">
                      <span><Star size={14} fill="orange" stroke="none" /> 4.9</span>
                      <span>•</span>
                      <span>{chef.experience} exp</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="featured-recipes section">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <h2 className="section-title">Trending Recipes</h2>
              <p className="section-desc">Most loved dishes this week</p>
            </div>
            <div>
              <Link to="/recipes" className="view-all-link">
                All Recipes <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="recipes-grid">
            {featuredRecipes.map((recipe, index) => (
              <div key={recipe.id} className="recipe-card-wrapper">
                <div className="recipe-card">
                  <div className="recipe-card-image">
                    <img src={recipe.image} alt={recipe.title} />
                    <span className="badge badge-primary difficulty-badge">
                      {recipe.difficulty}
                    </span>
                  </div>
                  <div className="recipe-card-content">
                    <span className="recipe-category">{recipe.category}</span>
                    <h3>{recipe.title}</h3>
                    <p>{recipe.description}</p>
                    <div className="recipe-meta-footer">
                      <div className="meta-items">
                        <span>⏱️ {recipe.prepTime}</span>
                        <span>🍽️ {recipe.servings}</span>
                      </div>
                      <Link to="/recipes" className="btn-icon">
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section-wrapper section">
        <div className="container">
          <div className="cta-section">
            <div className="cta-content">
              <h2>Join Our Chef Community</h2>
              <p>Share your culinary creations, build your portfolio, and connect with food lovers worldwide.</p>
              <Link to="/login" className="btn btn-white btn-lg">
                Become a Chef
              </Link>
            </div>
            <div className="cta-image">
              <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=400&h=400&fit=crop" alt="Chef cooking" />
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home-page {
          min-height: 100vh;
        }

        /* HERO SECTION */
        /* HERO SECTION */
        .hero {
          position: relative;
          min-height: 600px;
          display: flex;
          align-items: center;
          padding: 80px 0;
          background-color: #FEF3C7; /* Cream background */
          overflow: hidden;
        }

        .hero-overlay {
          display: none;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: var(--spacing-4xl);
          align-items: center;
        }

        .hero-content {
          color: var(--color-dark);
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: 6px 14px;
          background: rgba(0, 0, 0, 0.05);
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-lg);
          color: var(--color-dark);
        }

        .text-accent {
          color: #EA580C;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--spacing-lg);
          color: var(--color-dark);
        }

        .text-primary {
          color: var(--color-primary);
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: #4B5563;
          margin-bottom: var(--spacing-2xl);
          line-height: 1.6;
          max-width: 600px;
        }

        .hero-buttons {
          display: flex;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-2xl);
        }

        .btn-outline-light {
          background: transparent;
          border: 2px solid var(--color-dark);
          color: var(--color-dark);
        }

        .btn-outline-light:hover {
          background: var(--color-dark);
          color: var(--color-white);
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: var(--spacing-xl);
          padding-top: var(--spacing-lg);
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .stat {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-dark);
        }

        .stat-label {
          font-size: 0.875rem;
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #4B5563;
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: rgba(0, 0, 0, 0.1);
        }

        /* Hero Image - Right Side */
        .hero-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .image-blob {
          width: 450px;
          height: 450px;
          border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
          overflow: hidden;
          box-shadow: 20px 20px 60px rgba(0,0,0,0.1), -20px -20px 60px rgba(255,255,255,0.5);
          animation: blob-bounce 8s infinite ease-in-out;
          background: #fff;
          border: 8px solid rgba(255,255,255,0.6);
        }

        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.1); /* Slight zoom for neat cut */
        }

        @keyframes blob-bounce {
          0%, 100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translateY(0); }
          33% { border-radius: 70% 30% 30% 70% / 50% 30% 70% 50%; transform: translateY(-10px); }
          66% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; transform: translateY(5px); }
        }

        .floating-card {
          position: absolute;
          background: white;
          padding: 12px 20px;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          gap: 12px;
          animation: float 6s ease-in-out infinite;
          z-index: 10;
        }

        .floating-card.top-right {
          top: 40px;
          right: 20px;
          animation-delay: 1s;
        }

        .card-icon {
          font-size: 1.5rem;
          background: #FEF2F2;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .card-text {
          display: flex;
          flex-direction: column;
          font-size: 0.9rem;
          line-height: 1.2;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }

        /* SECTION HEADERS */
        .section-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: var(--spacing-3xl);
        }

        .section-desc {
          color: var(--color-gray);
          font-size: 1.1rem;
          margin-top: var(--spacing-xs);
        }

        /* FEATURES GRID */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr); /* 4 columns for features */
          gap: var(--spacing-2xl);
          margin-top: var(--spacing-3xl);
        }

        .feature-card {
          padding: var(--spacing-xl);
          background: var(--color-white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          text-align: center;
          transition: transform 0.3s ease;
          height: 100%;
        }

        .feature-card:hover {
          transform: translateY(-5px);
        }

        .feature-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background: var(--color-cream);
          color: var(--color-primary);
          border-radius: 50%;
          margin-bottom: var(--spacing-lg);
        }

        /* CHEF CARDS */
        .chefs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr); /* Hard constraint: 3 columns */
          gap: var(--spacing-2xl);
        }

        .chef-card {
          display: block;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          background: var(--color-white);
          transition: transform 0.3s ease;
          height: 100%; /* Equal height */
        }

        .chef-card:hover {
          transform: translateY(-5px);
        }

        .chef-card-image {
          height: 280px;
        }

        .chef-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .chef-card-content {
          padding: var(--spacing-lg);
        }

        .chef-card-content h3 {
          margin-bottom: 4px;
          color: var(--color-dark);
        }

        .chef-card .specialty {
          color: var(--color-gray);
          font-size: 0.9rem;
          margin-bottom: var(--spacing-md);
        }

        .chef-stats {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: 0.85rem;
          color: var(--color-gray);
        }

        /* RECIPE CARDS */
        .recipes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr); /* Hard constraint: 3 columns */
          gap: var(--spacing-2xl);
        }

        .recipe-card-wrapper {
          height: 100%;
        }

        .recipe-card {
          height: 100%;
          display: flex;
          flex-direction: column;
          background: var(--color-white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: transform 0.3s ease;
        }

        .recipe-card:hover {
          transform: translateY(-5px);
        }

        .recipe-card-image {
          position: relative;
          height: 200px;
        }

        .recipe-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .difficulty-badge {
          position: absolute;
          top: 10px;
          right: 10px;
        }

        .recipe-card-content {
          padding: var(--spacing-lg);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .recipe-category {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--color-primary);
          font-weight: 700;
          margin-bottom: var(--spacing-xs);
        }

        .recipe-card-content h3 {
          margin-bottom: var(--spacing-sm);
        }

        .recipe-card-content p {
          color: var(--color-gray);
          font-size: 0.9rem;
          margin-bottom: var(--spacing-lg);
          line-height: 1.5;
        }

        .recipe-meta-footer {
          margin-top: auto;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-light-gray);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .meta-items {
          display: flex;
          gap: var(--spacing-md);
          font-size: 0.85rem;
          color: var(--color-gray);
        }
        
        .btn-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--color-cream);
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* CTA SECTION */
        .cta-section-wrapper {
          padding-bottom: var(--spacing-4xl);
        }

        .cta-section {
          background: var(--color-dark);
          border-radius: var(--radius-xl);
          display: flex;
          overflow: hidden;
        }

        .cta-content {
          padding: var(--spacing-3xl);
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .cta-content h2 {
          color: var(--color-white);
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
        }

        .cta-content p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.1rem;
          margin-bottom: var(--spacing-xl);
        }

        .cta-image {
          flex: 1;
        }

        .cta-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .btn-white {
          background: var(--color-white);
          color: var(--color-dark);
          align-self: flex-start;
          border: none;
        }

        .btn-white:hover {
          background: var(--color-gray);
        }

        @media (max-width: 1024px) {
           .chefs-grid, .recipes-grid {
             grid-template-columns: repeat(2, 1fr);
           }
           .features-grid {
             grid-template-columns: repeat(2, 1fr);
           }
        }

        @media (max-width: 900px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .cta-section {
            flex-direction: column;
          }
        }

        @media (max-width: 768px) {
           .hero-grid {
             grid-template-columns: 1fr;
             text-align: center;
             gap: var(--spacing-xl);
           }
           .hero-buttons {
             justify-content: center;
           }
           .hero-stats {
             justify-content: center;
           }
           .chefs-grid, .recipes-grid, .features-grid {
             grid-template-columns: 1fr;
           }
           .hero {
             height: auto;
             min-height: 500px;
             padding: var(--spacing-2xl) 0;
           }
           .image-blob {
             width: 300px;
             height: 300px;
           }
        }      `}</style>
    </div>
  );
};

export default Home;
