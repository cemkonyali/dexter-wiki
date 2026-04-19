import { useState, useEffect } from 'react';
import { fetchCast, SHOW_IDS } from '../services/api';
import CastCard from '../components/CastCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function CastPage() {
  const [cast, setCast]           = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  const loadCast = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCast(SHOW_IDS.dexter);
      setCast(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCast(); }, []);

  // Filter by actor name or character name
  const filtered = cast.filter(member => {
    const q = searchQuery.toLowerCase();
    return (
      member.person.name.toLowerCase().includes(q) ||
      member.character.name.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">

      {/* Page header */}
      <div className="mb-10">
        <h1 className="font-display text-5xl text-red-700 tracking-wider mb-3">Cast</h1>
        <div className="w-16 h-0.5 bg-red-800 mb-4" />
        <p className="font-body text-neutral-400 text-lg max-w-2xl">
          The talented actors who brought Dexter's dark world to life.
          Hover to reveal full colour — just like Dexter removing his mask.
        </p>
      </div>

      {loading && <LoadingSpinner message="Assembling the suspects..." />}
      {error   && <ErrorMessage message={error} onRetry={loadCast} />}

      {!loading && !error && (
        <>
          {/* Search */}
          <div className="max-w-md mb-8">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search actor or character name..."
            />
          </div>

          {/* Count */}
          <p className="font-mono text-xs text-neutral-600 mb-6 tracking-wide">
            Showing {filtered.length} of {cast.length} cast members
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {filtered.map(member => (
                <CastCard key={member.person.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-mono text-neutral-600 text-sm">No cast members found.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
