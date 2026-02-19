import React, { useState, useEffect } from 'react';
import { X, Plus, Upload, Save, Clock, ChefHat, AlignLeft, List, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RecipeForm = ({ recipe, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        difficulty: 'Medium',
        prepTime: '',
        cookTime: '',
        servings: '',
        image: '',
        ingredients: [''],
        instructions: ['']
    });

    const [activeSection, setActiveSection] = useState('basics'); // basics, details, ingredients, instructions

    useEffect(() => {
        if (recipe) {
            setFormData({
                title: recipe.title || '',
                description: recipe.description || '',
                category: recipe.category || '',
                difficulty: recipe.difficulty || 'Medium',
                prepTime: recipe.prepTime || '',
                cookTime: recipe.cookTime || '',
                servings: recipe.servings || '',
                image: recipe.image || '',
                ingredients: recipe.ingredients || [''],
                instructions: recipe.instructions || ['']
            });
        }
    }, [recipe]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (index, value, field) => {
        const newArray = [...formData[field]];
        newArray[index] = value;
        setFormData(prev => ({ ...prev, [field]: newArray }));
    };

    const addArrayItem = (field) => {
        setFormData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
    };

    const removeArrayItem = (index, field) => {
        const newArray = formData[field].filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, [field]: newArray }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const inputFocusVariant = {
        focus: { scale: 1.01, borderColor: "var(--color-primary)", boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)" }
    };

    return (
        <motion.div
            className="recipe-form-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <form onSubmit={handleSubmit}>
                <div className="form-layout">
                    {/* Left Side: Navigation/Progress */}
                    <div className="form-sidebar">
                        <h3>Recipe Details</h3>
                        <ul className="step-nav">
                            {['basics', 'ingredients', 'instructions'].map((step, idx) => (
                                <li
                                    key={step}
                                    className={activeSection === step ? 'active' : ''}
                                    onClick={() => setActiveSection(step)}
                                >
                                    <div className="step-icon">
                                        {idx + 1}
                                    </div>
                                    <span>{step.charAt(0).toUpperCase() + step.slice(1)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Side: content */}
                    <div className="form-content">
                        <AnimatePresence mode="wait">
                            {activeSection === 'basics' && (
                                <motion.div
                                    key="basics"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="form-section-content"
                                >
                                    <h2>Basic Information</h2>
                                    <p className="section-desc">Let's start with the core details of your dish.</p>

                                    <div className="form-group full-width">
                                        <label>Recipe Title</label>
                                        <motion.input
                                            whileFocus="focus"
                                            variants={inputFocusVariant}
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="e.g. Grandma's Secret Apple Pie"
                                            required
                                        />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Description</label>
                                        <motion.textarea
                                            whileFocus="focus"
                                            variants={inputFocusVariant}
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            className="form-textarea"
                                            placeholder="Tell the story behind this recipe..."
                                            required
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Category</label>
                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                className="form-select"
                                                required
                                            >
                                                <option value="">Select...</option>
                                                <option value="Main Course">Main Course</option>
                                                <option value="Appetizer">Appetizer</option>
                                                <option value="Dessert">Dessert</option>
                                                <option value="Breakfast">Breakfast</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Difficulty</label>
                                            <select
                                                name="difficulty"
                                                value={formData.difficulty}
                                                onChange={handleChange}
                                                className="form-select"
                                            >
                                                <option value="Easy">Easy</option>
                                                <option value="Medium">Medium</option>
                                                <option value="Hard">Hard</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-row three-cols">
                                        <div className="form-group">
                                            <label>Prep Time</label>
                                            <input
                                                type="text"
                                                name="prepTime"
                                                value={formData.prepTime}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="30 min"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Cook Time</label>
                                            <input
                                                type="text"
                                                name="cookTime"
                                                value={formData.cookTime}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="1 hour"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Servings</label>
                                            <input
                                                type="text"
                                                name="servings"
                                                value={formData.servings}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="4 people"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Cover Image URL</label>
                                        <div className="image-input-wrapper">
                                            <input
                                                type="url"
                                                name="image"
                                                value={formData.image}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="https://..."
                                            />
                                            {formData.image && (
                                                <div className="image-preview-mini">
                                                    <img src={formData.image} alt="Preview" />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="section-footer">
                                        <button type="button" className="btn btn-primary" onClick={() => setActiveSection('ingredients')}>
                                            Next: Ingredients
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {activeSection === 'ingredients' && (
                                <motion.div
                                    key="ingredients"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="form-section-content"
                                >
                                    <div className="section-header-row">
                                        <div>
                                            <h2>Ingredients</h2>
                                            <p className="section-desc">List everything needed for this dish.</p>
                                        </div>
                                        <button type="button" onClick={() => addArrayItem('ingredients')} className="btn btn-outline btn-sm">
                                            <Plus size={16} /> Add
                                        </button>
                                    </div>

                                    <div className="dynamic-list">
                                        {formData.ingredients.map((item, index) => (
                                            <div key={index} className="list-item">
                                                <div className="drag-handle">
                                                    <div className="dot"></div><div className="dot"></div>
                                                </div>
                                                <input
                                                    type="text"
                                                    value={item}
                                                    onChange={(e) => handleArrayChange(index, e.target.value, 'ingredients')}
                                                    className="form-input"
                                                    placeholder={`Ingredient ${index + 1}`}
                                                    autoFocus={index === formData.ingredients.length - 1 && item === ''}
                                                />
                                                <button type="button" onClick={() => removeArrayItem(index, 'ingredients')} className="remove-btn">
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="section-footer">
                                        <button type="button" className="btn btn-outline" onClick={() => setActiveSection('basics')}>Back</button>
                                        <button type="button" className="btn btn-primary" onClick={() => setActiveSection('instructions')}>
                                            Next: Instructions
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {activeSection === 'instructions' && (
                                <motion.div
                                    key="instructions"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="form-section-content"
                                >
                                    <div className="section-header-row">
                                        <div>
                                            <h2>Instructions</h2>
                                            <p className="section-desc">Step-by-step guide to perfection.</p>
                                        </div>
                                        <button type="button" onClick={() => addArrayItem('instructions')} className="btn btn-outline btn-sm">
                                            <Plus size={16} /> Add Step
                                        </button>
                                    </div>

                                    <div className="dynamic-list">
                                        {formData.instructions.map((item, index) => (
                                            <div key={index} className="list-item align-top">
                                                <span className="step-number">{index + 1}</span>
                                                <textarea
                                                    value={item}
                                                    onChange={(e) => handleArrayChange(index, e.target.value, 'instructions')}
                                                    className="form-textarea step-textarea"
                                                    placeholder={`Describe what to do in step ${index + 1}...`}
                                                />
                                                <button type="button" onClick={() => removeArrayItem(index, 'instructions')} className="remove-btn">
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="section-footer">
                                        <button type="button" className="btn btn-outline" onClick={() => setActiveSection('ingredients')}>Back</button>
                                        <button type="submit" className="btn btn-primary btn-lg">
                                            <CheckCircle size={20} /> Publish Recipe
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </form>

            <style jsx>{`
                .recipe-form-card {
                    background: var(--color-white);
                    border-radius: var(--radius-xl);
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);
                    max-width: 900px;
                    margin: 0 auto;
                    overflow: hidden;
                }

                .form-layout {
                    display: grid;
                    grid-template-columns: 240px 1fr;
                    height: 100%;
                    min-height: 600px;
                }

                .form-sidebar {
                    background: #F9FAFB;
                    padding: var(--spacing-xl);
                    border-right: 1px solid var(--color-light-gray);
                }

                .form-sidebar h3 {
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    color: var(--color-gray);
                    letter-spacing: 1px;
                    margin-bottom: var(--spacing-xl);
                }

                .step-nav {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }

                .step-nav li {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    padding: var(--spacing-md);
                    margin-bottom: var(--spacing-sm);
                    border-radius: var(--radius-lg);
                    cursor: pointer;
                    color: var(--color-gray);
                    font-weight: 500;
                    transition: all 0.2s;
                }

                .step-nav li:hover {
                    background: rgba(0,0,0,0.03);
                }

                .step-nav li.active {
                    background: var(--color-white);
                    color: var(--color-primary);
                    box-shadow: var(--shadow-sm);
                }

                .step-icon {
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    border: 2px solid #D1D5DB;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.8rem;
                    font-weight: 700;
                }

                .step-nav li.active .step-icon {
                    border-color: var(--color-primary);
                    background: var(--color-primary);
                    color: white;
                }

                .form-content {
                    padding: var(--spacing-3xl);
                }

                .form-section-content h2 {
                    font-size: 2rem;
                    margin-bottom: var(--spacing-xs);
                    color: var(--color-dark);
                }

                .section-desc {
                    color: var(--color-gray);
                    margin-bottom: var(--spacing-xl);
                }

                .form-group {
                    margin-bottom: var(--spacing-lg);
                }
                
                .full-width {
                    width: 100%;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    color: #374151;
                    font-size: 0.95rem;
                }

                .form-input, .form-textarea, .form-select {
                    width: 100%;
                    padding: 12px 16px;
                    border: 1px solid #E5E7EB;
                    border-radius: var(--radius-lg);
                    font-size: 1rem;
                    transition: border-color 0.2s, box-shadow 0.2s;
                    background: #F9FAFB;
                }

                .form-input:focus, .form-textarea:focus, .form-select:focus {
                    background: white;
                    outline: none;
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
                }

                .form-textarea {
                    min-height: 120px;
                    resize: vertical;
                }

                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-lg);
                }

                .form-row.three-cols {
                    grid-template-columns: 1fr 1fr 1fr;
                }

                .section-footer {
                    margin-top: var(--spacing-3xl);
                    padding-top: var(--spacing-xl);
                    border-top: 1px solid var(--color-light-gray);
                    display: flex;
                    justify-content: flex-end;
                    gap: var(--spacing-md);
                }

                .dynamic-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .list-item {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    background: #F9FAFB;
                    padding: var(--spacing-sm);
                    border-radius: var(--radius-lg);
                    border: 1px solid transparent;
                    transition: all 0.2s;
                }
                
                .list-item:focus-within {
                    background: white;
                    border-color: #E5E7EB;
                    box-shadow: var(--shadow-sm);
                }
                
                .list-item.align-top {
                    align-items: flex-start;
                }

                .step-number {
                    width: 32px;
                    height: 32px;
                    background: var(--color-primary);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    flex-shrink: 0;
                    margin-top: 4px;
                }
                
                .remove-btn {
                    background: none;
                    border: none;
                    color: #9CA3AF;
                    cursor: pointer;
                    padding: 8px;
                    border-radius: 50%;
                }
                
                .remove-btn:hover {
                    color: #EF4444;
                    background: #FEF2F2;
                }
                
                .step-textarea {
                    min-height: 80px;
                    background: transparent;
                    border: none;
                    padding: 8px 0;
                }
                
                .step-textarea:focus {
                    box-shadow: none;
                }
                
                .image-input-wrapper {
                    position: relative;
                }
                
                .image-preview-mini {
                    position: absolute;
                    right: 8px;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 40px;
                    height: 40px;
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    border: 1px solid #E5E7EB;
                }
                
                .image-preview-mini img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                @media (max-width: 768px) {
                    .form-layout {
                        grid-template-columns: 1fr;
                    }
                    .form-sidebar {
                        display: none; /* Simplify for mobile, or better yet create a mobile nav */
                    }
                    .form-row, .form-row.three-cols {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </motion.div>
    );
};

export default RecipeForm;
