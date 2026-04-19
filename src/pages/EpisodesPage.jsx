import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchEpisodesBySeason, fetchSeasons, SHOW_IDS } from '../services/api';
import EpisodeCard from '../components/EpisodeCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function EpisodesPage() {
  const { seasonId } = useParams();

  const [episodes, setEpisodes]     = useState([]);
  const [season, setSeason]         = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder]   = useState('asc'); // 'asc' | 'desc' | 'rating'
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [eps, seasons] = await Promise.all([
        fetchEpisodesBySeason(seasonId),
        fetchSeasons(SHOW_IDS.dexter),
      ]);
      setEpisodes(eps);
      const found = seasons.find(s => String(s.id) === String(seasonId));
      setSeason(found ?? null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [seasonId]);

  // Apply search filter
  const filtered = episodes.filter(ep =>
    ep.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Apply sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === 'rating') {
      return (b.rating?.average ?? 0) - (a.rating?.average ?? 0);
    }
    return sortOrder === 'asc' ? a.number - b.number : b.number - a.number;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-xs text-neutral-600 mb-8">
        <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/seasons" className="hover:text-red-600 transition-colors">Seasons</Link>
        <span>/</span>
        <span className="text-neutral-400">Season {season?.number ?? '...'}</span>
      </nav>

      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-5xl text-red-700 tracking-wider mb-2">
          Season {season?.number}
        </h1>
        <div className="w-16 h-0.5 bg-red-800 mb-4" />
        {season?.premiereDate && (
          <p className="font-mono text-xs text-neutral-500 tracking-widest">
            {season.premiereDate}
            {season.endDate ? ` — ${season.endDate}` : ''}
          </p>
        )}
      </div>

      {loading && <LoadingSpinner message="Loading episodes..." />}
      {error   && <ErrorMessage message={error} onRetry={loadData} />}

      {!loading && !error && (
        <>
          {/* Filters toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search episodes by title..."
              />
            </div>

            {/* Sort selector */}
            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className="bg-neutral-900 border border-neutral-700 focus:border-red-800
                         text-neutral-300 font-mono text-sm rounded-lg px-4 py-3 outline-none
                         transition-colors cursor-pointer"
            >
              <option value="asc">Episode ↑</option>
              <option value="desc">Episode ↓</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>

          {/* Results count */}
          <p className="font-mono text-xs text-neutral-600 mb-6 tracking-wide">
            Showing {sorted.length} of {episodes.length} episodes
            {searchQuery && ` for "${searchQuery}"`}
          </p>

          {/* Episodes grid */}
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sorted.map(ep => (
                <EpisodeCard key={ep.id} episode={ep} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-mono text-neutral-600 text-sm">No episodes found matching your search.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
