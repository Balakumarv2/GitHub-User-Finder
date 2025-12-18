import React, { useState } from 'react';
import './App.css';

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);

const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
);

function App() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async (e) => {
    e.preventDefault();
    if (!username) return;

    setLoading(true);
    setError(null);
    setUser(null);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error('User not found');
      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>User Finder🐾</h1>
      </header>

      <form className="search-bar" onSubmit={fetchUser}>
        <div className="search-input-wrapper">
          <SearchIcon />
          <input 
            type="text" 
            placeholder="Search GitHub username..." 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {error && <div className="error-card">No results found</div>}

      {user && (
        <div className="profile-card">
          <div className="profile-top">
            <img src={user.avatar_url} alt={user.login} className="avatar" />
            <div className="user-intro">
              <div className="title-row">
                <h2>{user.name || user.login}</h2>
                <span className="date">Joined {new Date(user.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <p className="handle">@{user.login}</p>
            </div>
          </div>

          <div className="profile-content">
            <p className="bio">{user.bio || 'This profile has no bio'}</p>

            <div className="stats-box">
              <div className="stat">
                <span>Repos</span>
                <strong>{user.public_repos}</strong>
              </div>
              <div className="stat">
                <span>Followers</span>
                <strong>{user.followers}</strong>
              </div>
              <div className="stat">
                <span>Following</span>
                <strong>{user.following}</strong>
              </div>
            </div>

            <div className="info-links">
              <div className={`info-item ${!user.location ? 'disabled' : ''}`}>
                <MapIcon /> {user.location || 'Not Available'}
              </div>
              <div className={`info-item ${!user.blog ? 'disabled' : ''}`}>
                <LinkIcon /> 
                {user.blog ? <a href={user.blog} target="_blank" rel="noreferrer">Website</a> : 'Not Available'}
              </div>
              <div className="info-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                <a href={user.html_url} target="_blank" rel="noreferrer">GitHub Profile</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;