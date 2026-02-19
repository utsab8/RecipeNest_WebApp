import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, BookOpen, Settings, LogOut, TrendingUp, Bell } from 'lucide-react';
import { useAuth } from '../context/authContext';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();

  const [showNotifications, setShowNotifications] = React.useState(false);
  const [notifications, setNotifications] = React.useState([
    { id: 1, text: "Someone commented on your Spicy Tuna Roll recipe", time: "2 min ago", unread: true },
    { id: 2, text: "You have a new follower: Chef Mario", time: "1 hour ago", unread: true },
    { id: 3, text: "Your recipe Burger attained 100 views", time: "3 hours ago", unread: false },
    { id: 4, text: "Welcome to RecipeNest! Complete your profile.", time: "1 day ago", unread: false }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const menuItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { path: '/dashboard/profile', icon: <User size={20} />, label: 'My Profile' },
    { path: '/dashboard/recipes', icon: <BookOpen size={20} />, label: 'My Recipes' },
    { path: '/dashboard/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  const currentPath = location.pathname;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="dashboard-layout">
      <div className="container">
        <div className="dashboard-grid">
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <div className="user-profile-section">
              <div className="avatar-wrapper">
                <img src={user?.image || 'https://via.placeholder.com/150'} alt="Profile" className="user-avatar" />
                <div className="online-indicator"></div>
              </div>
              <div className="user-info">
                <h3>{user?.name || 'Chef'}</h3>
                <p className="user-role">Master Chef</p>
              </div>
            </div>

            <nav className="dashboard-nav">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${currentPath === item.path ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {currentPath === item.path && <motion.div layoutId="activeNav" className="active-indicator" />}
                </Link>
              ))}
            </nav>

            <div className="sidebar-footer">
              <button className="nav-item logout-btn">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="dashboard-content">
            {currentPath === '/dashboard' && (
              <motion.div
                className="overview-section"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="page-header">
                  <div>
                    <h1 className="page-title">Dashboard Overview</h1>
                    <p className="page-subtitle">Here's what's happening with your recipes today.</p>
                  </div>
                  <div className="header-actions">
                    <div className="notification-wrapper">
                      <button
                        className="icon-btn-notification"
                        onClick={() => setShowNotifications(!showNotifications)}
                      >
                        <Bell size={20} />
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                      </button>

                      <AnimatePresence>
                        {showNotifications && (
                          <motion.div
                            className="notifications-dropdown"
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="dropdown-header">
                              <h3>Notifications</h3>
                              <button onClick={markAllAsRead} className="mark-read-btn">Mark all read</button>
                            </div>
                            <div className="dropdown-body">
                              {notifications.length > 0 ? (
                                notifications.map(notification => (
                                  <div key={notification.id} className={`notification-item ${notification.unread ? 'unread' : ''}`}>
                                    <div className="notif-content">
                                      <p>{notification.text}</p>
                                      <span className="notif-time">{notification.time}</span>
                                    </div>
                                    {notification.unread && <div className="unread-dot"></div>}
                                  </div>
                                ))
                              ) : (
                                <div className="empty-state">No notifications</div>
                              )}
                            </div>
                            <div className="dropdown-footer">
                              <button className="view-all-btn">View All</button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <Link to="/recipes/new" className="btn btn-primary btn-sm">
                      + New Recipe
                    </Link>
                  </div>
                </div>

                <div className="stats-grid">
                  <motion.div variants={itemVariants} className="stat-card">
                    <div className="stat-icon-wrapper bg-blue-soft">
                      <BookOpen size={24} className="text-blue" />
                    </div>
                    <div className="stat-info">
                      <h3>12</h3>
                      <p>Total Recipes</p>
                    </div>
                    <div className="stat-trend positive">
                      <TrendingUp size={16} /> <span>+2 this week</span>
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="stat-card">
                    <div className="stat-icon-wrapper bg-purple-soft">
                      <User size={24} className="text-purple" />
                    </div>
                    <div className="stat-info">
                      <h3>1.2k</h3>
                      <p>Profile Views</p>
                    </div>
                    <div className="stat-trend positive">
                      <TrendingUp size={16} /> <span>+15%</span>
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="stat-card">
                    <div className="stat-icon-wrapper bg-orange-soft">
                      <LayoutDashboard size={24} className="text-orange" />
                    </div>
                    <div className="stat-info">
                      <h3>4.8</h3>
                      <p>Average Rating</p>
                    </div>
                    <div className="stat-trend neutral">
                      <span>45 reviews</span>
                    </div>
                  </motion.div>
                </div>

                <motion.div variants={itemVariants} className="recent-activity-card">
                  <div className="card-header">
                    <h2>Recent Activity</h2>
                    <span className="view-all">View All</span>
                  </div>
                  <div className="activity-list">
                    {[
                      { text: "You published a new recipe: Spicy Tuna Roll", time: "2 hours ago", type: "publish" },
                      { text: "Your profile bio was updated", time: "1 day ago", type: "update" },
                      { text: "New comment on Homemade Pasta", time: "2 days ago", type: "comment" },
                      { text: "Your recipe Burger attained 100 views", time: "3 days ago", type: "milestone" }
                    ].map((activity, index) => (
                      <div key={index} className="activity-item">
                        <div className={`activity-icon type-${activity.type}`}></div>
                        <div className="activity-content">
                          <p>{activity.text}</p>
                          <span className="activity-time">{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </main>
        </div>
      </div>

      <style jsx>{`
        .dashboard-layout {
          min-height: 100vh;
          padding: var(--spacing-2xl) 0;
          background: #F9FAFB; /* Very light gray/cool white */
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: var(--spacing-2xl);
        }

        /* Sidebar Styling */
        .dashboard-sidebar {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-xl);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          height: fit-content;
          position: sticky;
          top: 100px;
          border: 1px solid rgba(0,0,0,0.03);
        }

        .user-profile-section {
          text-align: center;
          padding-bottom: var(--spacing-xl);
          margin-bottom: var(--spacing-xl);
          border-bottom: 1px solid var(--color-light-gray);
        }

        .avatar-wrapper {
          position: relative;
          display: inline-block;
          margin-bottom: var(--spacing-md);
        }

        .user-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--color-white);
          box-shadow: 0 4px 14px rgba(0,0,0,0.1);
        }

        .online-indicator {
          position: absolute;
          bottom: 5px;
          right: 5px;
          width: 14px;
          height: 14px;
          background: #10B981;
          border-radius: 50%;
          border: 2px solid var(--color-white);
        }

        .user-info h3 {
          font-size: 1.1rem;
          color: var(--color-dark);
          margin-bottom: 2px;
        }

        .user-role {
          font-size: 0.85rem;
          color: var(--color-gray);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .dashboard-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: 12px 16px;
          color: var(--color-gray);
          text-decoration: none;
          border-radius: var(--radius-lg);
          transition: all 0.2s ease;
          position: relative;
          font-weight: 500;
        }

        .nav-item:hover {
          background: #FEF2F2; /* Very light red */
          color: var(--color-primary);
        }

        .nav-item.active {
          background: #FEF2F2;
          color: var(--color-primary);
          font-weight: 600;
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          background: var(--color-primary);
          border-radius: 0 4px 4px 0;
        }
        
        .sidebar-footer {
            margin-top: var(--spacing-2xl);
            padding-top: var(--spacing-lg);
            border-top: 1px solid var(--color-light-gray);
        }
        
        .logout-btn {
            width: 100%;
            border: none;
            background: none;
            cursor: pointer;
            justify-content: flex-start;
        }
        
        .logout-btn:hover {
            color: #EF4444;
            background: #FEF2F2;
        }

        /* Content Styling */
        .dashboard-content {
            min-width: 0; /* Prevents overflow issues */
        }
        
        .page-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: var(--spacing-2xl);
        }
        
        .page-title {
            font-size: 1.8rem;
            color: var(--color-dark);
            margin-bottom: 4px;
        }
        
        .page-subtitle {
            color: var(--color-gray);
        }
        
        .header-actions {
            display: flex;
            align-items: center;
            gap: var(--spacing-lg);
        }
        
        .icon-btn-notification {
            position: relative;
            background: var(--color-white);
            border: 1px solid var(--color-light-gray);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-gray);
            cursor: pointer;
            transition: all 0.2s ease;
        }
        
        .icon-btn-notification:hover {
            border-color: var(--color-primary);
            color: var(--color-primary);
            box-shadow: var(--shadow-sm);
        }
        
        .notification-badge {
            position: absolute;
            top: -2px;
            right: -2px;
            background: #EF4444;
            color: white;
            font-size: 0.7rem;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            border: 2px solid var(--color-white);
        }

        .notification-wrapper {
            position: relative;
        }

        .notifications-dropdown {
            position: absolute;
            top: 50px;
            right: 0;
            width: 320px;
            background: white;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            z-index: 100;
            border: 1px solid #E5E7EB;
            overflow: hidden;
        }

        .dropdown-header {
            padding: 12px 16px;
            border-bottom: 1px solid #F3F4F6;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #F9FAFB;
        }

        .dropdown-header h3 {
            font-size: 0.95rem;
            margin: 0;
            font-weight: 600;
            color: var(--color-dark);
        }

        .mark-read-btn {
            background: none;
            border: none;
            color: var(--color-primary);
            font-size: 0.8rem;
            cursor: pointer;
            font-weight: 500;
        }

        .dropdown-body {
            max-height: 300px;
            overflow-y: auto;
        }

        .notification-item {
            padding: 12px 16px;
            border-bottom: 1px solid #F3F4F6;
            display: flex;
            justify-content: space-between;
            align-items: start;
            transition: background 0.2s;
            cursor: pointer;
        }

        .notification-item:hover {
            background: #FEF2F2;
        }

        .notification-item.unread {
            background: #FFF1F2;
        }

        .notif-content p {
            margin: 0 0 4px 0;
            font-size: 0.9rem;
            color: var(--color-dark);
            line-height: 1.4;
        }

        .notif-time {
            font-size: 0.75rem;
            color: var(--color-gray);
        }

        .unread-dot {
            width: 8px;
            height: 8px;
            background: #EF4444;
            border-radius: 50%;
            flex-shrink: 0;
            margin-top: 6px;
        }

        .dropdown-footer {
            padding: 8px;
            text-align: center;
            border-top: 1px solid #F3F4F6;
        }

        .view-all-btn {
            background: none;
            border: none;
            color: var(--color-gray);
            font-size: 0.85rem;
            cursor: pointer;
            font-weight: 500;
            width: 100%;
        }

        .view-all-btn:hover {
            color: var(--color-primary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-2xl);
        }

        .stat-card {
          padding: var(--spacing-xl);
          background: var(--color-white);
          border-radius: var(--radius-xl);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
          border: 1px solid rgba(0,0,0,0.03);
          transition: transform 0.2s ease;
        }
        
        .stat-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        
        .stat-icon-wrapper {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: var(--spacing-xs);
        }
        
        .bg-blue-soft { background: #E0F2FE; }
        .text-blue { color: #0284C7; }
        
        .bg-purple-soft { background: #F3E8FF; }
        .text-purple { color: #9333EA; }
        
        .bg-orange-soft { background: #FFEDD5; }
        .text-orange { color: #EA580C; }

        .stat-info h3 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 2px;
            color: var(--color-dark);
        }
        
        .stat-info p {
            color: var(--color-gray);
            font-size: 0.95rem;
        }
        
        .stat-trend {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 0.85rem;
            font-weight: 500;
        }
        
        .stat-trend.positive { color: #10B981; }
        .stat-trend.neutral { color: var(--color-gray); }

        .recent-activity-card {
            background: var(--color-white);
            border-radius: var(--radius-xl);
            padding: var(--spacing-xl);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            border: 1px solid rgba(0,0,0,0.03);
        }
        
        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: var(--spacing-lg);
            padding-bottom: var(--spacing-md);
            border-bottom: 1px solid var(--color-light-gray);
        }
        
        .card-header h2 {
            font-size: 1.25rem;
            color: var(--color-dark);
            margin: 0;
        }
        
        .view-all {
            color: var(--color-primary);
            font-size: 0.9rem;
            font-weight: 500;
            cursor: pointer;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
        }

        .activity-item {
          display: flex;
          gap: var(--spacing-lg);
          padding: var(--spacing-md) 0;
          border-bottom: 1px solid #F3F4F6;
        }
        
        .activity-item:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }
        
        .activity-icon {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            margin-top: 6px;
            flex-shrink: 0;
            position: relative;
        }
        
        .activity-icon::after {
            content: '';
            position: absolute;
            top: 12px;
            left: 50%;
            transform: translateX(-50%);
            width: 2px;
            height: calc(100% + var(--spacing-lg));
            background: #F3F4F6;
        }
        
        .activity-item:last-child .activity-icon::after {
            display: none;
        }
        
        .activity-icon.type-publish { background: #10B981; border: 2px solid white; box-shadow: 0 0 0 2px #A7F3D0; }
        .activity-icon.type-update { background: #3B82F6; border: 2px solid white; box-shadow: 0 0 0 2px #BFDBFE; }
        .activity-icon.type-comment { background: #F59E0B; border: 2px solid white; box-shadow: 0 0 0 2px #FDE68A; }
        .activity-icon.type-milestone { background: #8B5CF6; border: 2px solid white; box-shadow: 0 0 0 2px #DDD6FE; }

        .activity-content p {
          margin: 0 0 4px 0;
          font-size: 0.95rem;
          color: var(--color-dark);
        }

        .activity-time {
          font-size: 0.8rem;
          color: var(--color-gray);
        }

        @media (max-width: 900px) {
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-sidebar {
            display: none; /* In a real app, move to a drawer or top menu */
          }
          
          .stats-grid {
              grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
