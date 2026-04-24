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
          )}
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

const Hero = ({ movie }) => {
  return (
    <section className="hero">
      <div className="hero-backdrop">
        <img src={movie.backdrop} alt={movie.title} />
      </div>
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hero-content"
      >
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">
            <Play fill="black" size={24} />
            Play
          </button>
          <button className="btn btn-secondary">
            <Info size={24} />
            More Info
          </button>
        </div>
      </motion.div>
    </section>
  );
};

const MovieCard = ({ movie, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.1, zIndex: 50 }}
      className="movie-card"
      onClick={() => onClick(movie)}
    >
      <img src={movie.poster} alt={movie.title} />
      <div className="movie-card-info">
        <h4 className="movie-card-title">{movie.title}</h4>
        <div className="flex items-center gap-4" style={{ marginTop: '0.5rem' }}>
          <span style={{ color: '#46d369', fontSize: '0.8rem', fontWeight: 'bold' }}>{movie.rating} Match</span>
          <span style={{ color: '#fff', fontSize: '0.8rem' }}>{movie.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

const Row = ({ title, movies, onMovieClick }) => {
  if (movies.length === 0) return null;
  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-posters">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </div>
  );
};

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        onClick={(e) => e.stopPropagation()}
        className="modal-content"
        style={{
          width: '100%',
          maxWidth: '850px',
          backgroundColor: '#181818',
          borderRadius: '8px',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <button onClick={onClose} style={{ position: 'absolute', right: '20px', top: '20px', zIndex: 10, background: '#181818', color: 'white', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        <div style={{ position: 'relative', height: '480px' }}>
          <img src={movie.backdrop} alt={movie.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(to top, #181818, transparent)' }}></div>
          <div style={{ position: 'absolute', bottom: '40px', left: '40px' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{movie.title}</h1>
            <div className="flex gap-4">
              <button className="btn btn-primary"><Play fill="black" size={24} /> Play</button>
              <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}><Plus size={24} /></button>
            </div>
          </div>
        </div>
        <div style={{ padding: '2rem 2.5rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
          <div>
            <div className="flex items-center gap-4" style={{ marginBottom: '1rem' }}>
              <span style={{ color: '#46d369', fontWeight: 'bold' }}>{movie.rating} Match</span>
              <span>{movie.year}</span>
              <span style={{ border: '1px solid #808080', padding: '0 0.4rem', fontSize: '0.7rem' }}>HD</span>
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.5' }}>{movie.description}</p>
          </div>
          <div>
            <p style={{ color: '#808080', fontSize: '0.9rem', marginBottom: '0.5rem' }}><span style={{ color: '#555' }}>Genres:</span> {movie.genres.join(', ')}</p>
            <p style={{ color: '#808080', fontSize: '0.9rem' }}><span style={{ color: '#555' }}>This show is:</span> Thrilling, Exciting</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const LandingPage = ({ onLogin }) => {
  return (
    <div className="landing-page" style={{ 
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-07583908f1a5/4f0559f0-f9f6-4905-961f-13a88701833d/IN-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg)',
      backgroundSize: 'cover',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 1rem'
    }}>
      <nav style={{ position: 'absolute', top: 0, width: '100%', padding: '1.5rem 4%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" style={{ height: '2.5rem' }} />
        <button onClick={onLogin} className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '1rem' }}>Sign In</button>
      </nav>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="landing-content" 
        style={{ maxWidth: '800px' }}
      >
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem' }}>Unlimited movies, TV shows and more.</h1>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 400, marginBottom: '1.5rem' }}>Watch anywhere. Cancel anytime.</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Ready to watch? Enter your email to create or restart your membership.</p>
        
        <div className="flex items-center" style={{ gap: 0, justifyContent: 'center' }}>
          <input 
            type="email" 
            placeholder="Email address" 
            style={{ 
              padding: '1.2rem', 
              width: '400px', 
              border: 'none', 
              borderRadius: '2px 0 0 2px',
              fontSize: '1rem'
            }} 
          />
          <button 
            onClick={onLogin}
            className="btn btn-primary" 
            style={{ 
              borderRadius: '0 2px 2px 0', 
              padding: '1.1rem 2rem',
              fontSize: '1.4rem'
            }}
          >
            Get Started &gt;
          </button>
        </div>
      </motion.div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const featuredMovie = MOVIES[0];

  if (!isLoggedIn) {
    return <LandingPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const filteredCategories = CATEGORIES.map(cat => ({
    ...cat,
    movies: cat.movies.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  }));

  return (
    <div className="app fade-in">
      <Navbar onSearch={setSearchQuery} />
      <Hero movie={featuredMovie} />
      
      <div className="rows-container">
        {filteredCategories.map(category => (
          <Row 
            key={category.id} 
            title={category.name} 
            movies={category.movies} 
            onMovieClick={setSelectedMovie}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedMovie && (
          <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        )}
      </AnimatePresence>

      <footer style={{ padding: '5rem 4%', borderTop: '1px solid #333', marginTop: '5rem', color: '#808080', fontSize: '0.9rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div className="flex flex-col gap-4">
            <span>FAQ</span>
            <span>Investor Relations</span>
            <span>Privacy</span>
            <span>Speed Test</span>
          </div>
          <div className="flex flex-col gap-4">
            <span>Help Centre</span>
            <span>Jobs</span>
            <span>Cookie Preferences</span>
            <span>Legal Notices</span>
          </div>
          <div className="flex flex-col gap-4">
            <span>Account</span>
            <span>Ways to Watch</span>
            <span>Corporate Information</span>
            <span>Only on Netflix</span>
          </div>
          <div className="flex flex-col gap-4">
            <span>Media Centre</span>
            <span>Terms of Use</span>
            <span>Contact Us</span>
          </div>
        </div>
        <p>© 2026 Netflix Clone by Antigravity AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
