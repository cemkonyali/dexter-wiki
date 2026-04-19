import { useState, useEffect } from 'react';
import { fetchSeasons, SHOW_IDS } from '../services/api';
import SeasonCard from '../components/SeasonCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function SeasonsPage() {
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const loadSeasons = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSeasons(SHOW_IDS.dexter);
      setSeasons(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadSeasons(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">

      {/* Page header */}
      <div className="mb-10">
        <h1 className="font-display text-5xl text-red-700 tracking-wider mb-3">Seasons</h1>
        <div className="w-16 h-0.5 bg-red-800 mb-4" />
        <p className="font-body text-neutral-400 text-lg max-w-2xl">
          Eight seasons of blood, deception, and the constant battle between Dexter's two sides.
          Select a season to browse its episodes.
        </p>
      </div>

      {loading && <LoadingSpinner message="Fetching seasons..." />}
      {error   && <ErrorMessage message={error} onRetry={loadSeasons} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {seasons.map(season => (
            <SeasonCard key={season.id} season={season} />
          ))}
        </div>
      )}
    </div>
  );
}
