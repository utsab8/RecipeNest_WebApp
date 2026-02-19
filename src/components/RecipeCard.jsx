import React, { useState } from 'react';
import { Clock, Users, Heart, Share2, ChevronDown, ChevronUp, Facebook, Twitter, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RecipeCard = ({ recipe }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const toggleExpand = () => setIsExpanded(!isExpanded);
    const toggleLike = () => setIsLiked(!isLiked);

    const shareRecipe = (platform) => {
        // Mock share functionality
        alert(`Sharing ${recipe.title} on ${platform}`);
    };

    return (
        <motion.div
            className="recipe-card"
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="card-image-container">
                <img src={recipe.image} alt={recipe.title} className="card-image" />
                <span className={`badge badge-difficulty ${recipe.difficulty.toLowerCase()}`}>
                    {recipe.difficulty}
                </span>
                <button
                    className={`like-btn ${isLiked ? 'liked' : ''}`}
                    onClick={toggleLike}
                    aria-label="Like recipe"
                >
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                </button>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <span className="category">{recipe.category}</span>
                    <h3 className="title">{recipe.title}</h3>
                </div>

                <p className="description">{recipe.description}</p>

                <div className="meta-info">
                    <div className="meta-item">
                        <Clock size={16} />
                        <span>{recipe.prepTime}</span>
                    </div>
                    <div className="meta-item">
                        <Users size={16} />
                        <span>{recipe.servings} servings</span>
                    </div>
                </div>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            className="expanded-content"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="divider"></div>

                            <div className="ingredients-section">
                                <h4>Ingredients</h4>
                                <ul className="ingredients-list">
                                    {recipe.ingredients.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="instructions-section">
                                <h4>Instructions</h4>
                                <ol className="instructions-list">
                                    {recipe.instructions.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))}
                                </ol>
                            </div>

                            <div className="social-share">
                                <span>Share:</span>
                                <button onClick={() => shareRecipe('Facebook')} className="share-btn facebook">
                                    <Facebook size={18} />
                                </button>
                                <button onClick={() => shareRecipe('Twitter')} className="share-btn twitter">
                                    <Twitter size={18} />
                                </button>
                                <button onClick={() => shareRecipe('WhatsApp')} className="share-btn whatsapp">
                                    <MessageCircle size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    className="expand-btn"
                    onClick={toggleExpand}
                >
                    {isExpanded ? (
                        <>Read Less <ChevronUp size={18} /></>
                    ) : (
                        <>Read More <ChevronDown size={18} /></>
                    )}
                </button>
            </div>

            <style jsx>{`
        .recipe-card {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
        }

        .card-image-container {
          position: relative;
          height: 250px;
          overflow: hidden;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .recipe-card:hover .card-image {
          transform: scale(1.05);
        }

        .badge-difficulty {
          position: absolute;
          top: var(--spacing-md);
          left: var(--spacing-md);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-transform: uppercase;
        }

        .badge-difficulty.easy { background: #DCFCE7; color: #166534; }
        .badge-difficulty.medium { background: #FEF3C7; color: #92400E; }
        .badge-difficulty.hard { background: #FEE2E2; color: #991B1B; }

        .like-btn {
          position: absolute;
          top: var(--spacing-md);
          right: var(--spacing-md);
          background: rgba(255, 255, 255, 0.9);
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--color-gray);
          transition: all var(--transition-fast);
          box-shadow: var(--shadow-sm);
        }

        .like-btn:hover {
          transform: scale(1.1);
        }

        .like-btn.liked {
          color: var(--color-error);
          background: #FEF2F2;
        }

        .card-content {
          padding: var(--spacing-lg);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .card-header {
          margin-bottom: var(--spacing-sm);
        }

        .category {
          font-size: var(--font-size-xs);
          color: var(--color-primary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .title {
          font-size: var(--font-size-xl);
          color: var(--color-dark);
          margin-top: var(--spacing-xs);
        }

        .description {
          color: var(--color-gray);
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-md);
          line-height: 1.5;
        }

        .meta-info {
          display: flex;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-md);
          color: var(--color-gray);
          font-size: var(--font-size-sm);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
        }

        .divider {
          height: 1px;
          background: var(--color-light-gray);
          margin: var(--spacing-md) 0;
        }

        .expanded-content {
          overflow: hidden;
        }

        .ingredients-section,
        .instructions-section {
          margin-bottom: var(--spacing-lg);
        }

        h4 {
          font-size: var(--font-size-base);
          color: var(--color-dark);
          margin-bottom: var(--spacing-sm);
        }

        .ingredients-list,
        .instructions-list {
          padding-left: var(--spacing-lg);
          color: var(--color-gray);
          font-size: var(--font-size-sm);
        }

        .ingredients-list li,
        .instructions-list li {
          margin-bottom: var(--spacing-xs);
        }

        .social-share {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
          padding-top: var(--spacing-md);
          border-top: 1px dashed var(--color-light-gray);
        }

        .social-share span {
          font-size: var(--font-size-sm);
          color: var(--color-gray);
          font-weight: 500;
        }

        .share-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--color-white);
          transition: transform var(--transition-fast);
        }

        .share-btn:hover {
          transform: translateY(-2px);
        }

        .share-btn.facebook { background: #1877F2; }
        .share-btn.twitter { background: #1DA1F2; }
        .share-btn.whatsapp { background: #25D366; }

        .expand-btn {
          width: 100%;
          padding: var(--spacing-sm);
          margin-top: auto;
          background: var(--color-light-gray);
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-dark);
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-xs);
          transition: background var(--transition-fast);
        }

        .expand-btn:hover {
          background: #E5E7EB;
        }
      `}</style>
        </motion.div>
    );
};

export default RecipeCard;
