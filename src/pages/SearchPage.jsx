import { useState, useEffect, useRef } from 'react';
import { fetchAllEpisodes, SHOW_IDS } from '../services/api';
import EpisodeCard from '../components/EpisodeCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function SearchPage() {
  const [allEpisodes, setAllEpisodes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  // Debounce timer ref
  const debounceRef = useRef(null);

  const loadEpisodes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllEpisodes(SHOW_IDS.dexter);
      setAllEpisodes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEpisodes(); }, []);

  // Unique season numbers for the filter dropdown
  const seasonNumbers = [...new Set(allEpisodes.map(e => e.season))].sort((a, b) => a - b);

  // Apply all filters
  const filtered = allEpisodes.filter(ep => {
    // Text search on episode title
    const matchesText = ep.name.toLowerCase().includes(searchQuery.toLowerCase());

    // Season filter
    const matchesSeason = seasonFilter === 'all' || String(ep.season) === seasonFilter;

    // Rating filter
    let matchesRating = true;
    if (ratingFilter === 'high')   matchesRating = (ep.rating?.average ?? 0) >= 8;
    if (ratingFilter === 'medium') matchesRating = (ep.rating?.average ?? 0) >= 7 && (ep.rating?.average ?? 0) < 8;
    if (ratingFilter === 'low')    matchesRating = (ep.rating?.average ?? 0) > 0 && (ep.rating?.average ?? 0) < 7;
    if (ratingFilter === 'unrated') matchesRating = !ep.rating?.average;

    return matchesText && matchesSeason && matchesRating;
  });

  const hasActiveFilters = searchQuery || seasonFilter !== 'all' || ratingFilter !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setSeasonFilter('all');
    setRatingFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">

      {/* Page header */}
      <div className="mb-10">
        <h1 className="font-display text-5xl text-red-700 tracking-wider mb-3">Search</h1>
        <div className="w-16 h-0.5 bg-red-800 mb-4" />
        <p className="font-body text-neutral-400 text-lg max-w-2xl">
          Search and filter through all {allEpisodes.length} episodes of Dexter.
          Find your favourite kills — we mean, storylines.
        </p>
      </div>

      {loading && <LoadingSpinner message="Loading all case files..." />}
      {error   && <ErrorMessage message={error} onRetry={loadEpisodes} />}

      {!loading && !error && (
        <>
          {/* Filter controls */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              {/* Text search */}
              <div className="sm:col-span-1">
                <label className="block font-mono text-xs text-neutral-500 tracking-widest uppercase mb-2">
                  Episode Title
                </label>
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="e.g. Dexter, Blood..."
                />
              </div>

              {/* Season filter */}
              <div>
                <label className="block font-mono text-xs text-neutral-500 tracking-widest uppercase mb-2">
                  Season
                </label>
                <select
                  value={seasonFilter}
                  onChange={e => setSeasonFilter(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 focus:border-red-800
                             text-neutral-300 font-mono text-sm rounded-lg px-4 py-3 outline-none
                             transition-colors cursor-pointer"
                >
                  <option value="all">All Seasons</option>
                  {seasonNumbers.map(n => (
                    <option key={n} value={String(n)}>Season {n}</option>
                  ))}
                </select>
              </div>

              {/* Rating filter */}
              <div>
                <label className="block font-mono text-xs text-neutral-500 tracking-widest uppercase mb-2">
                  Rating
                </label>
                <select
                  value={ratingFilter}
                  onChange={e => setRatingFilter(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 focus:border-red-800
                             text-neutral-300 font-mono text-sm rounded-lg px-4 py-3 outline-none
                             transition-colors cursor-pointer"
                >
                  <option value="all">All Ratings</option>
                  <option value="high">★ 8.0+ (Top Tier)</option>
                  <option value="medium">★ 7.0 – 7.9</option>
                  <option value="low">★ Below 7.0</option>
                  <option value="unrated">Unrated</option>
                </select>
              </div>
            </div>

            {/* Active filter summary + clear */}
            {hasActiveFilters && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-800">
                <p className="font-mono text-xs text-neutral-500">
                  {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
                </p>
                <button
                  onClick={clearFilters}
                  className="font-mono text-xs text-red-700 hover:text-red-500 tracking-widest
                             uppercase transition-colors"
                >
                  Clear Filters ✕
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(ep => (
                <EpisodeCard key={ep.id} episode={ep} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="font-display text-3xl text-neutral-700 mb-3">No Results</p>
              <p className="font-mono text-sm text-neutral-600">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
