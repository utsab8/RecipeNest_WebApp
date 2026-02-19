import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    MapPin,
    Award,
    Clock,
    Instagram,
    Facebook,
    Twitter,
    Mail,
    ChefHat,
    ArrowRight
} from 'lucide-react';
import { getChefById, getRecipesByChef } from '../data/mockData';
import RecipeCard from '../components/RecipeCard';

const ChefProfile = () => {
    const { id } = useParams();
    const chef = getChefById(parseInt(id));
    const chefRecipes = getRecipesByChef(parseInt(id));

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!chef) {
        return (
            <div className="container section text-center">
                <h2>Chef not found</h2>
                <Link to="/chefs" className="btn btn-primary">Back to Chefs</Link>
            </div>
        );
    }

    return (
        <div className="chef-profile-page">
            {/* Profile Header */}
            <section className="profile-header">
                <div className="container">
                    <div className="profile-wrapper">
                        <div className="profile-image-container animate-scaleIn">
                            <img src={chef.image} alt={chef.name} className="profile-image" />
                        </div>

                        <div className="profile-info animate-slideInRight">
                            <div className="info-header">
                                <div>
                                    <h1 className="profile-name">{chef.name}</h1>
                                    <p className="profile-specialty">{chef.specialty}</p>
                                </div>
                                <div className="experience-badge-large">
                                    <Award size={20} />
                                    <span>{chef.experience} Exp.</span>
                                </div>
                            </div>

                            <div className="bio-section">
                                <h3>About Chef</h3>
                                <p>{chef.bio}</p>
                            </div>

                            <div className="connect-section">
                                <h3>Connect with Chef</h3>
                                <div className="social-links-large">
                                    {chef.social.instagram && (
                                        <a href={chef.social.instagram} target="_blank" rel="noopener noreferrer" className="social-btn instagram">
                                            <Instagram size={24} />
                                        </a>
                                    )}
                                    {chef.social.facebook && (
                                        <a href={chef.social.facebook} target="_blank" rel="noopener noreferrer" className="social-btn facebook">
                                            <Facebook size={24} />
                                        </a>
                                    )}
                                    {chef.social.twitter && (
                                        <a href={chef.social.twitter} target="_blank" rel="noopener noreferrer" className="social-btn twitter">
                                            <Twitter size={24} />
                                        </a>
                                    )}
                                    {chef.social.email && (
                                        <a href={`mailto:${chef.social.email}`} className="social-btn email">
                                            <Mail size={24} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chef's Recipes */}
            <section className="chef-recipes section">
                <div className="container">
                    <div className="section-header">
                        <div className="header-icon">
                            <ChefHat size={32} />
                        </div>
                        <h2>Chef's Portfolio</h2>
                        <p className="section-subtitle">Discover {chef.name.split(' ')[0]}'s signature recipes</p>
                    </div>

                    <div className="recipes-grid">
                        {chefRecipes.length > 0 ? (
                            chefRecipes.map(recipe => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))
                        ) : (
                            <p className="no-recipes">No recipes added yet.</p>
                        )}
                    </div>

                    <div className="text-center mt-xl">
                        <Link to="/recipes" className="btn btn-outline">
                            View All Recipes <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .chef-profile-page {
          min-height: 100vh;
          background: var(--color-light-gray);
        }

        .profile-header {
          background: var(--color-white);
          padding: var(--spacing-4xl) 0;
          box-shadow: var(--shadow-sm);
        }

        .profile-wrapper {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: var(--spacing-3xl);
          align-items: start;
        }

        .profile-image-container {
          position: sticky;
          top: 100px;
        }

        .profile-image {
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          border: 4px solid var(--color-white);
        }

        .info-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-xl);
          border-bottom: 2px solid var(--color-light-gray);
          padding-bottom: var(--spacing-lg);
        }

        .profile-name {
          font-size: var(--font-size-4xl);
          color: var(--color-dark);
          margin-bottom: var(--spacing-xs);
        }

        .profile-specialty {
          font-size: var(--font-size-xl);
          color: var(--color-primary);
          font-weight: 500;
        }

        .experience-badge-large {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-md) var(--spacing-lg);
          background: var(--color-cream);
          color: var(--color-secondary-dark);
          border-radius: var(--radius-full);
          font-weight: 600;
          box-shadow: var(--shadow-sm);
        }

        .bio-section {
          margin-bottom: var(--spacing-xl);
        }

        .bio-section h3,
        .connect-section h3 {
          font-size: var(--font-size-xl);
          color: var(--color-dark);
          margin-bottom: var(--spacing-md);
        }

        .bio-section p {
          font-size: var(--font-size-lg);
          color: var(--color-gray);
          line-height: 1.8;
        }

        .social-links-large {
          display: flex;
          gap: var(--spacing-md);
        }

        .social-btn {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-white);
          transition: all var(--transition-base);
          box-shadow: var(--shadow-md);
        }

        .social-btn:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .social-btn.instagram { background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); }
        .social-btn.facebook { background: #3b5998; }
        .social-btn.twitter { background: #1da1f2; }
        .social-btn.email { background: var(--color-primary); }

        .chef-recipes {
          padding-top: var(--spacing-3xl);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-3xl);
        }

        .header-icon {
          width: 64px;
          height: 64px;
          background: var(--color-cream);
          color: var(--color-secondary);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--spacing-md);
        }

        .recipes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--spacing-xl);
        }

        .mt-xl {
          margin-top: var(--spacing-3xl);
        }

        @media (max-width: 900px) {
          .profile-wrapper {
            grid-template-columns: 1fr;
            gap: var(--spacing-xl);
          }

          .profile-image-container {
            position: static;
            max-width: 400px;
            margin: 0 auto;
          }

          .info-header {
            flex-direction: column;
            gap: var(--spacing-md);
          }
        }
      `}</style>
        </div>
    );
};

export default ChefProfile;
