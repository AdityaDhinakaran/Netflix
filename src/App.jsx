import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Play, Info, Plus, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOVIES, CATEGORIES } from './data';
import './App.css';

const Navbar = ({ onSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
          className="logo"
        />
        <ul className="nav-links">
          <li><a href="#" className="nav-link active">Home</a></li>
          <li><a href="#" className="nav-link">TV Shows</a></li>
          <li><a href="#" className="nav-link">Movies</a></li>
          <li><a href="#" className="nav-link">New & Popular</a></li>
          <li><a href="#" className="nav-link">My List</a></li>
        </ul>
      </div>
      <div className="nav-right">
        <div className={`search-container ${showSearch ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', background: showSearch ? 'rgba(0,0,0,0.75)' : 'transparent', border: showSearch ? '1px solid white' : 'none', padding: '0.2rem 0.5rem', transition: 'all 0.3s' }}>
          <Search className="nav-icon" onClick={() => setShowSearch(!showSearch)} />
          {showSearch && (
            <input
              autoFocus
              type="text"
              placeholder="Titles, people, genres"
              onChange={(e) => onSearch(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'white', paddingLeft: '0.5rem', outline: 'none', width: '200px' }}
            />
          )}``
        </div>
        <span className="nav-link">DVD</span>
        <Bell className="nav-icon" />
        <div className="flex items-center gap-4">
          <div style={{ width: '32px', height: '32px', borderRadius: '4px', overflow: 'hidden' }}>
            <img src="https://occ-0-1492-3662.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABdpkabKqQAIn_Mg9fP966v8K3D007M683L8uXS8G8XpY33vQ7A5J87K5u-3nS7G08t5A7L.png?r=e6e" alt="Profile" />
          </div>
          <ChevronDown className="nav-icon" style={{ width: '14px' }} />
        </div>
      </div>
    </nav>
  );
};
