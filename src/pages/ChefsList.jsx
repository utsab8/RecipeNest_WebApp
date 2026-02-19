import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Award } from 'lucide-react';
import { mockChefs } from '../data/mockData';

const ChefsList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSpecialty, setFilterSpecialty] = useState('all');

    // Get unique specialties
    const specialties = ['all', ...new Set(mockChefs.map(chef => chef.specialty))];

    // Filter chefs
    const filteredChefs = mockChefs.filter(chef => {
        const matchesSearch = chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chef.specialty.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterSpecialty === 'all' || chef.specialty === filterSpecialty;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="chefs-list-page">
            {/* Hero Section */}
            <section className="page-hero">
                <div className="container">
                    <h1 className="page-title">Meet Our Talented Chefs</h1>
                    <p className="page-subtitle">
                        Discover passionate culinary experts sharing their knowledge and recipes
                    </p>
                </div>
            </section>

            {/* Search and Filter */}
            <section className="search-section">
                <div className="container">
                    <div className="search-bar">
                        <div className="search-input-wrapper">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search chefs by name or specialty..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <select
                            value={filterSpecialty}
                            onChange={(e) => setFilterSpecialty(e.target.value)}
                            className="filter-select"
                        >
                            {specialties.map(specialty => (
                                <option key={specialty} value={specialty}>
                                    {specialty === 'all' ? 'All Specialties' : specialty}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </section>

            {/* Chefs Grid */}
            <section className="chefs-section section-sm">
                <div className="container">
                    {filteredChefs.length === 0 ? (
                        <div className="no-results">
                            <p>No chefs found matching your criteria.</p>
                        </div>
                    ) : (
                        <>
                            <p className="results-count">
                                Showing {filteredChefs.length} {filteredChefs.length === 1 ? 'chef' : 'chefs'}
                            </p>
                            <div className="chefs-grid">
                                {filteredChefs.map((chef) => (
                                    <Link to={`/chef/${chef.id}`} key={chef.id} className="chef-card">
                                        <div className="chef-card-header">
                                            <img src={chef.image} alt={chef.name} className="chef-avatar" />
                                            <div className="chef-badge">
                                                <Award size={16} />
                                            </div>
                                        </div>
                                        <div className="chef-card-body">
                                            <h3 className="chef-name">{chef.name}</h3>
                                            <p className="chef-specialty">
                                                <span className="specialty-icon">👨‍🍳</span>
                                                {chef.specialty}
                                            </p>
                                            <p className="chef-bio">{chef.description}</p>
                                            <div className="chef-footer">
                                                <span className="experience-badge">
                                                    {chef.experience}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            <style jsx>{`
        .chefs-list-page {
          min-height: 100vh;
        }

        .page-hero {
          background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-dark) 100%);
          color: var(--color-white);
          padding: var(--spacing-3xl) 0;
          text-align: center;
        }

        .page-title {
          font-size: var(--font-size-5xl);
          color: var(--color-white);
          margin-bottom: var(--spacing-md);
        }

        .page-subtitle {
          font-size: var(--font-size-xl);
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin: 0 auto;
        }

        .search-section {
          padding: var(--spacing-2xl) 0;
          background: var(--color-light-gray);
        }

        .search-bar {
          display: flex;
          gap: var(--spacing-md);
          max-width: 800px;
          margin: 0 auto;
        }

        .search-input-wrapper {
          flex: 1;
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

        .filter-select {
          padding: var(--spacing-md) var(--spacing-lg);
          border: 2px solid var(--color-light-gray);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-base);
          background: var(--color-white);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .filter-select:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .results-count {
          color: var(--color-gray);
          margin-bottom: var(--spacing-lg);
          font-weight: 500;
        }

        .no-results {
          text-align: center;
          padding: var(--spacing-4xl);
          color: var(--color-gray);
          font-size: var(--font-size-lg);
        }

        .chefs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--spacing-xl);
        }

        .chef-card {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
        }

        .chef-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-2xl);
        }

        .chef-card-header {
          position: relative;
          padding: var(--spacing-xl);
          background: linear-gradient(135deg, var(--color-cream) 0%, var(--color-beige) 100%);
          display: flex;
          justify-content: center;
        }

        .chef-avatar {
          width: 150px;
          height: 150px;
          border-radius: var(--radius-full);
          object-fit: cover;
          border: 4px solid var(--color-white);
          box-shadow: var(--shadow-lg);
        }

        .chef-badge {
          position: absolute;
          top: var(--spacing-md);
          right: var(--spacing-md);
          width: 40px;
          height: 40px;
          background: var(--color-primary);
          color: var(--color-white);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
        }

        .chef-card-body {
          padding: var(--spacing-xl);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .chef-name {
          font-size: var(--font-size-xl);
          color: var(--color-dark);
          margin-bottom: var(--spacing-sm);
          text-align: center;
        }

        .chef-specialty {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-xs);
          color: var(--color-primary);
          font-weight: 600;
          margin-bottom: var(--spacing-md);
          font-size: var(--font-size-sm);
        }

        .specialty-icon {
          font-size: var(--font-size-lg);
        }

        .chef-bio {
          color: var(--color-gray);
          text-align: center;
          margin-bottom: var(--spacing-lg);
          flex: 1;
          line-height: 1.6;
        }

        .chef-footer {
          display: flex;
          justify-content: center;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-light-gray);
        }

        .experience-badge {
          display: inline-flex;
          align-items: center;
          padding: var(--spacing-sm) var(--spacing-lg);
          background: var(--color-cream);
          color: var(--color-secondary);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: var(--font-size-3xl);
          }

          .page-subtitle {
            font-size: var(--font-size-lg);
          }

          .search-bar {
            flex-direction: column;
          }

          .chefs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
};

export default ChefsList;
