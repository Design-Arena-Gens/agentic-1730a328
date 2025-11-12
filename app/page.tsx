'use client';

import { useState, useEffect } from 'react';

interface Game {
  rank: number;
  name: string;
  developer: string;
  icon: string;
  rating: number;
  ratingCount: string;
  category: string;
  url: string;
}

export default function Home() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchGames = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/games');
      if (!response.ok) throw new Error('Failed to fetch games');
      const data = await response.json();
      setGames(data.games);
    } catch (err) {
      setError('Failed to load battle royale games. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>🎮 Battle Royale Games</h1>
        <p>Top Rankings on the App Store</p>
      </div>

      {loading && <div className="loading">Loading top battle royale games...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && !error && games.length === 0 && (
        <div className="error">No battle royale games found.</div>
      )}

      {!loading && games.length > 0 && (
        <>
          <div className="games-grid">
            {games.map((game) => (
              <div
                key={game.rank}
                className="game-card"
                onClick={() => window.open(game.url, '_blank')}
              >
                <div className="game-rank">#{game.rank}</div>
                <img src={game.icon} alt={game.name} className="game-icon" />
                <h2 className="game-title">{game.name}</h2>
                <p className="game-developer">{game.developer}</p>
                <span className="game-category">{game.category}</span>
                <div className="game-rating">
                  <span className="rating-stars">{'⭐'.repeat(Math.round(game.rating))}</span>
                  <span className="rating-count">({game.ratingCount})</span>
                </div>
              </div>
            ))}
          </div>
          <button
            className="refresh-button"
            onClick={fetchGames}
            disabled={loading}
          >
            Refresh Rankings
          </button>
        </>
      )}
    </div>
  );
}
