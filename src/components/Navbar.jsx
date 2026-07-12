import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { StudentContext } from '../context/StudentContext';
import { GraduationCap, Users, Star } from 'lucide-react';

const Navbar = () => {
  const { favourites } = useContext(StudentContext);
  const location = useLocation();

  // Helper to determine if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo" id="nav-logo">
          <GraduationCap size={28} />
          <span>StudentHub</span>
        </Link>
        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            id="nav-link-students"
          >
            <Users size={18} />
            <span>Students</span>
          </Link>
          <Link
            to="/favourites"
            className={`nav-link ${isActive('/favourites') ? 'active' : ''}`}
            id="nav-link-favourites"
          >
            <Star size={18} />
            <span>Favourites</span>
            {favourites.length > 0 && (
              <span className="badge" id="favourites-count-badge">
                {favourites.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
