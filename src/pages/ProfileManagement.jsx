import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, BookOpen, Settings, Save, Upload } from 'lucide-react';
import { useAuth } from '../context/authContext';

// Reusing the sidebar layout for simplicity in this demo
const ProfileManagement = () => {
    const { user, updateProfile } = useAuth();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        specialty: user?.specialty || '',
        experience: user?.experience || '',
        bio: user?.bio || '',
        instagram: user?.social?.instagram || '',
        facebook: user?.social?.facebook || '',
        twitter: user?.social?.twitter || '',
    });

    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage({ type: '', text: '' });

        // Simulate API call
        setTimeout(() => {
            updateProfile({
                ...user,
                name: formData.name,
                specialty: formData.specialty,
                experience: formData.experience,
                bio: formData.bio,
                social: {
                    instagram: formData.instagram,
                    facebook: formData.facebook,
                    twitter: formData.twitter,
                    email: formData.email
                }
            });
            setIsSaving(false);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        }, 1000);
    };

    const menuItems = [
        { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
        { path: '/dashboard/profile', icon: <User size={20} />, label: 'My Profile' },
        { path: '/dashboard/recipes', icon: <BookOpen size={20} />, label: 'My Recipes' },
        { path: '/dashboard/settings', icon: <Settings size={20} />, label: 'Settings' },
    ];

    return (
        <div className="dashboard-layout">
            <div className="container">
                <div className="dashboard-grid">
                    {/* Sidebar (Duplicated for now, ideally a component) */}
                    <aside className="dashboard-sidebar">
                        <div className="user-brief">
                            <img src={user?.image} alt="Profile" className="user-avatar" />
                            <div className="user-info">
                                <h3>{user?.name}</h3>
                                <p>Edit Profile</p>
                            </div>
                        </div>

                        <nav className="dashboard-nav">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`nav-item ${item.path === '/dashboard/profile' ? 'active' : ''}`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="dashboard-content">
                        <h1 className="page-title">Manage Profile</h1>

                        {message.text && (
                            <div className={`alert alert-${message.type}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="profile-form">
                            <div className="form-section">
                                <h3>Basic Information</h3>
                                <div className="photo-upload">
                                    <img src={user?.image} alt="Profile" className="current-photo" />
                                    <button type="button" className="btn btn-outline btn-sm">
                                        <Upload size={16} /> Change Photo
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-md">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            className="form-input"
                                            disabled
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-md">
                                    <div className="form-group">
                                        <label className="form-label">Culinary Specialty</label>
                                        <input
                                            type="text"
                                            name="specialty"
                                            value={formData.specialty}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="e.g. Italian, Pastry"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Years of Experience</label>
                                        <input
                                            type="text"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="e.g. 10 years"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Bio</label>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        className="form-textarea"
                                        placeholder="Tell us about your culinary journey..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-section">
                                <h3>Social Media</h3>
                                <div className="grid grid-cols-1 gap-md">
                                    <div className="form-group">
                                        <label className="form-label">Instagram Profile URL</label>
                                        <input
                                            type="url"
                                            name="instagram"
                                            value={formData.instagram}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="https://instagram.com/username"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Facebook Profile URL</label>
                                        <input
                                            type="url"
                                            name="facebook"
                                            value={formData.facebook}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="https://facebook.com/username"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Twitter Profile URL</label>
                                        <input
                                            type="url"
                                            name="twitter"
                                            value={formData.twitter}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="https://twitter.com/username"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                                    {isSaving ? (
                                        'Saving...'
                                    ) : (
                                        <>
                                            <Save size={18} /> Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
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

        .alert {
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-lg);
        }

        .alert-success {
          background: #DCFCE7;
          color: #166534;
        }

        .form-section {
          margin-bottom: var(--spacing-xl);
          padding-bottom: var(--spacing-xl);
          border-bottom: 1px solid var(--color-light-gray);
        }

        .form-section h3 {
          margin-bottom: var(--spacing-lg);
          font-size: var(--font-size-lg);
        }

        .photo-upload {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }

        .current-photo {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-full);
          object-fit: cover;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
        }

        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-sidebar {
            display: none;
          }
        }
      `}</style>
        </div>
    );
};

export default ProfileManagement;
