import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Bell, Shield, Palette, Save, Moon, Sun,
    Smartphone, Mail, Lock, Globe, Monitor
} from 'lucide-react';
import { useAuth } from '../context/authContext';

const Settings = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [theme, setTheme] = useState('light');
    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        updates: true,
        marketing: false
    });

    const tabs = [
        { id: 'profile', label: 'Profile Settings', icon: <User size={18} /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
        { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    ];

    const toggleNotification = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="settings-page">
            <div className="container">
                <div className="settings-header">
                    <h1>Settings</h1>
                    <p>Manage your account preferences and application settings.</p>
                </div>

                <div className="settings-layout">
                    {/* Sidebar Navigation */}
                    <div className="settings-sidebar">
                        <nav>
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    {tab.icon}
                                    <span>{tab.label}</span>
                                    {activeTab === tab.id && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="active-indicator"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="settings-content">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="content-panel"
                            >
                                {activeTab === 'profile' && (
                                    <div className="panel-section">
                                        <h2>Profile Information</h2>
                                        <p className="panel-desc">Update your personal details and public profile.</p>

                                        <div className="profile-header-edit">
                                            <div className="avatar-preview">
                                                <img src={user?.image || 'https://via.placeholder.com/150'} alt="Profile" />
                                                <button className="change-avatar-btn">Change</button>
                                            </div>
                                            <div className="profile-info-display">
                                                <h3>{user?.name || 'Chef User'}</h3>
                                                <p className="badge">Master Chef</p>
                                            </div>
                                        </div>

                                        <form className="settings-form">
                                            <div className="form-group-row">
                                                <div className="form-group">
                                                    <label>Full Name</label>
                                                    <input type="text" defaultValue={user?.name || ''} className="settings-input" />
                                                </div>
                                                <div className="form-group">
                                                    <label>Username</label>
                                                    <input type="text" defaultValue="chef_master" className="settings-input" />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label>Bio</label>
                                                <textarea className="settings-textarea" placeholder="Tell us about yourself..." defaultValue="Passionate about culinary arts and sharing flavors with the world."></textarea>
                                            </div>
                                            <div className="form-group">
                                                <label>Website</label>
                                                <div className="input-icon-wrapper">
                                                    <Globe size={18} className="input-icon" />
                                                    <input type="url" placeholder="https://yourwebsite.com" className="settings-input pl-10" />
                                                </div>
                                            </div>
                                            <div className="form-actions">
                                                <button className="btn btn-primary">Save Changes</button>
                                            </div>
                                        </form>
                                    </div>
                                )}

                                {activeTab === 'appearance' && (
                                    <div className="panel-section">
                                        <h2>Appearance</h2>
                                        <p className="panel-desc">Customize how RecipeNest looks on your device.</p>

                                        <div className="theme-selector">
                                            <div
                                                className={`theme-option ${theme === 'light' ? 'selected' : ''}`}
                                                onClick={() => setTheme('light')}
                                            >
                                                <div className="theme-preview light">
                                                    <div className="preview-header"></div>
                                                    <div className="preview-body"></div>
                                                </div>
                                                <div className="theme-label">
                                                    <Sun size={16} /> Light Mode
                                                </div>
                                            </div>
                                            <div
                                                className={`theme-option ${theme === 'dark' ? 'selected' : ''}`}
                                                onClick={() => setTheme('dark')}
                                            >
                                                <div className="theme-preview dark">
                                                    <div className="preview-header"></div>
                                                    <div className="preview-body"></div>
                                                </div>
                                                <div className="theme-label">
                                                    <Moon size={16} /> Dark Mode
                                                </div>
                                            </div>
                                            <div
                                                className={`theme-option ${theme === 'system' ? 'selected' : ''}`}
                                                onClick={() => setTheme('system')}
                                            >
                                                <div className="theme-preview system">
                                                    <div className="preview-header"></div>
                                                    <div className="preview-body"></div>
                                                </div>
                                                <div className="theme-label">
                                                    <Monitor size={16} /> System
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'notifications' && (
                                    <div className="panel-section">
                                        <h2>Notifications</h2>
                                        <p className="panel-desc">Choose what we get in touch about.</p>

                                        <div className="notification-list">
                                            <div className="notification-item">
                                                <div className="notification-info">
                                                    <div className="icon-box bg-blue-soft text-blue">
                                                        <Mail size={20} />
                                                    </div>
                                                    <div>
                                                        <h3>Email Notifications</h3>
                                                        <p>Receive emails about your account activity.</p>
                                                    </div>
                                                </div>
                                                <label className="switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={notifications.email}
                                                        onChange={() => toggleNotification('email')}
                                                    />
                                                    <span className="slider round"></span>
                                                </label>
                                            </div>

                                            <div className="notification-item">
                                                <div className="notification-info">
                                                    <div className="icon-box bg-purple-soft text-purple">
                                                        <Smartphone size={20} />
                                                    </div>
                                                    <div>
                                                        <h3>Push Notifications</h3>
                                                        <p>Get instant notifications on your device.</p>
                                                    </div>
                                                </div>
                                                <label className="switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={notifications.push}
                                                        onChange={() => toggleNotification('push')}
                                                    />
                                                    <span className="slider round"></span>
                                                </label>
                                            </div>

                                            <div className="notification-item">
                                                <div className="notification-info">
                                                    <div className="icon-box bg-orange-soft text-orange">
                                                        <Bell size={20} />
                                                    </div>
                                                    <div>
                                                        <h3>Product Updates</h3>
                                                        <p>Stay up to date with new features.</p>
                                                    </div>
                                                </div>
                                                <label className="switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={notifications.updates}
                                                        onChange={() => toggleNotification('updates')}
                                                    />
                                                    <span className="slider round"></span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'security' && (
                                    <div className="panel-section">
                                        <h2>Security</h2>
                                        <p className="panel-desc">Manage your password and security settings.</p>

                                        <form className="settings-form">
                                            <div className="form-group">
                                                <label>Current Password</label>
                                                <div className="input-icon-wrapper">
                                                    <Lock size={18} className="input-icon" />
                                                    <input type="password" placeholder="••••••••" className="settings-input pl-10" />
                                                </div>
                                            </div>
                                            <div className="form-group-row">
                                                <div className="form-group">
                                                    <label>New Password</label>
                                                    <div className="input-icon-wrapper">
                                                        <Lock size={18} className="input-icon" />
                                                        <input type="password" placeholder="••••••••" className="settings-input pl-10" />
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <label>Confirm New Password</label>
                                                    <div className="input-icon-wrapper">
                                                        <Lock size={18} className="input-icon" />
                                                        <input type="password" placeholder="••••••••" className="settings-input pl-10" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-actions">
                                                <button className="btn btn-primary">Update Password</button>
                                            </div>
                                        </form>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .settings-page {
                    min-height: 100vh;
                    padding: var(--spacing-2xl) 0;
                    background: #F9FAFB;
                }

                .settings-header {
                    margin-bottom: var(--spacing-2xl);
                }

                .settings-header h1 {
                    font-size: 2.5rem;
                    color: var(--color-dark);
                    margin-bottom: var(--spacing-xs);
                }

                .settings-header p {
                    color: var(--color-gray);
                    font-size: 1.1rem;
                }

                .settings-layout {
                    display: grid;
                    grid-template-columns: 280px 1fr;
                    gap: var(--spacing-2xl);
                }

                /* Sidebar */
                .settings-sidebar {
                    background: var(--color-white);
                    padding: var(--spacing-lg);
                    border-radius: var(--radius-xl);
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    height: fit-content;
                }

                .tab-btn {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    padding: 12px 16px;
                    border: none;
                    background: transparent;
                    color: var(--color-gray);
                    font-weight: 500;
                    cursor: pointer;
                    border-radius: var(--radius-lg);
                    text-align: left;
                    margin-bottom: 4px;
                    position: relative;
                    transition: all 0.2s;
                }

                .tab-btn:hover {
                    color: var(--color-primary);
                    background: #FEF2F2;
                }

                .tab-btn.active {
                    color: var(--color-primary);
                    font-weight: 600;
                }

                .active-indicator {
                    position: absolute;
                    left: 0;
                    top: 0;
                    bottom: 0;
                    width: 3px;
                    background: var(--color-primary);
                    border-radius: 3px 0 0 3px;
                }

                /* Content Panel */
                .settings-content {
                    background: var(--color-white);
                    padding: var(--spacing-2xl);
                    border-radius: var(--radius-xl);
                    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
                    min-height: 500px;
                }

                .panel-section h2 {
                    font-size: 1.5rem;
                    color: var(--color-dark);
                    margin-bottom: var(--spacing-xs);
                }

                .panel-desc {
                    color: var(--color-gray);
                    margin-bottom: var(--spacing-xl);
                    padding-bottom: var(--spacing-lg);
                    border-bottom: 1px solid var(--color-light-gray);
                }

                .profile-header-edit {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-xl);
                    margin-bottom: var(--spacing-2xl);
                }

                .avatar-preview {
                    position: relative;
                    width: 100px;
                    height: 100px;
                }

                .avatar-preview img {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    object-fit: cover;
                }

                .change-avatar-btn {
                    position: absolute;
                    bottom: 0;
                    right: -10px;
                    background: var(--color-primary);
                    color: white;
                    border: 2px solid white;
                    border-radius: 20px;
                    padding: 4px 12px;
                    font-size: 0.75rem;
                    cursor: pointer;
                    font-weight: 600;
                }

                .badge {
                    display: inline-block;
                    background: #FEF3C7;
                    color: #D97706;
                    padding: 4px 10px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    margin-top: 4px;
                }

                .settings-form {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-lg);
                }

                .form-group-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-lg);
                }

                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    color: var(--color-dark);
                    font-weight: 500;
                    font-size: 0.9rem;
                }

                .settings-input, .settings-textarea {
                    width: 100%;
                    padding: 10px 14px;
                    border: 1px solid #E5E7EB;
                    border-radius: var(--radius-lg);
                    font-size: 1rem;
                    transition: all 0.2s;
                }

                .settings-input:focus, .settings-textarea:focus {
                    border-color: var(--color-primary);
                    outline: none;
                    box-shadow: 0 0 0 3px rgba(220,38,38,0.1);
                }

                .settings-textarea {
                    min-height: 100px;
                    resize: vertical;
                }

                .input-icon-wrapper {
                    position: relative;
                }

                .input-icon {
                    position: absolute;
                    left: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #9CA3AF;
                }

                .pl-10 {
                    padding-left: 40px;
                }

                /* Theme Selector */
                .theme-selector {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: var(--spacing-lg);
                }

                .theme-option {
                    cursor: pointer;
                    border: 2px solid transparent;
                    border-radius: var(--radius-lg);
                    padding: 8px;
                    transition: all 0.2s;
                }

                .theme-option.selected {
                    border-color: var(--color-primary);
                    background: #FEF2F2;
                }

                .theme-preview {
                    height: 100px;
                    border-radius: var(--radius-md);
                    margin-bottom: var(--spacing-md);
                    border: 1px solid #E5E7EB;
                    overflow: hidden;
                    position: relative;
                }

                .theme-preview.light { background: #f3f4f6; }
                .theme-preview.light .preview-header { background: white; height: 15px; }
                .theme-preview.light .preview-body { background: white; height: 60px; margin: 10px; border-radius: 4px; }

                .theme-preview.dark { background: #111827; }
                .theme-preview.dark .preview-header { background: #1F2937; height: 15px; }
                .theme-preview.dark .preview-body { background: #1F2937; height: 60px; margin: 10px; border-radius: 4px; }

                .theme-preview.system { background: linear-gradient(135deg, #f3f4f6 50%, #111827 50%); }

                .theme-label {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    font-weight: 500;
                    color: var(--color-dark);
                }

                /* Toggles */
                .notification-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-xl);
                }

                .notification-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--spacing-md);
                    border: 1px solid #E5E7EB;
                    border-radius: var(--radius-lg);
                }

                .notification-info {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-lg);
                }

                .icon-box {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .bg-blue-soft { background: #E0F2FE; }
                .text-blue { color: #0284C7; }
                .bg-purple-soft { background: #F3E8FF; }
                .text-purple { color: #9333EA; }
                .bg-orange-soft { background: #FFEDD5; }
                .text-orange { color: #EA580C; }

                .notification-info h3 {
                    margin: 0;
                    font-size: 1rem;
                    color: var(--color-dark);
                }

                .notification-info p {
                    margin: 0;
                    font-size: 0.85rem;
                    color: var(--color-gray);
                }

                .switch {
                    position: relative;
                    display: inline-block;
                    width: 50px;
                    height: 26px;
                }

                .switch input {
                    opacity: 0;
                    width: 0;
                    height: 0;
                }

                .slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: #E5E7EB;
                    transition: .4s;
                }

                .slider:before {
                    position: absolute;
                    content: "";
                    height: 20px;
                    width: 20px;
                    left: 3px;
                    bottom: 3px;
                    background-color: white;
                    transition: .4s;
                }

                input:checked + .slider {
                    background-color: var(--color-primary);
                }

                input:checked + .slider:before {
                    transform: translateX(24px);
                }

                .slider.round {
                    border-radius: 34px;
                }

                .slider.round:before {
                    border-radius: 50%;
                }

                @media (max-width: 768px) {
                    .settings-layout {
                        grid-template-columns: 1fr;
                    }
                    
                    .theme-selector {
                        grid-template-columns: 1fr;
                    }
                    
                    .form-group-row {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default Settings;
