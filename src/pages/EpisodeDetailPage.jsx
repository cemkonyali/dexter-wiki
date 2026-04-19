import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchEpisodeById, stripHtml } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function EpisodeDetailPage() {
  const { episodeId } = useParams();
  const [episode, setEpisode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const loadEpisode = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEpisodeById(episodeId);
      setEpisode(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEpisode(); }, [episodeId]);

  if (loading) return <LoadingSpinner message="Opening case file..." />;
  if (error)   return <ErrorMessage message={error} onRetry={loadEpisode} />;
  if (!episode) return null;

  const summary = stripHtml(episode.summary);
  const rating  = episode.rating?.average;
  const seasonId = episode._links?.season?.href?.split('/').pop();

  return (
    <div className="animate-fadeIn">

      {/* Hero with episode image */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        {episode.image?.original ? (
          <img
            src={episode.image.original}
            alt={episode.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-red-950/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />

        {/* Episode code badge */}
        <div className="absolute top-6 right-6 bg-red-900/90 px-4 py-2 rounded font-mono text-sm
                        text-red-100 tracking-widest">
          S{String(episode.season).padStart(2,'0')} E{String(episode.number).padStart(2,'0')}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-neutral-600 mb-6">
          <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/seasons" className="hover:text-red-600 transition-colors">Seasons</Link>
          <span>/</span>
          {seasonId && (
            <>
              <Link to={`/seasons/${seasonId}/episodes`} className="hover:text-red-600 transition-colors">
                Season {episode.season}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-neutral-400 truncate max-w-xs">{episode.name}</span>
        </nav>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl text-neutral-100 leading-tight mb-4">
          {episode.name}
        </h1>

        {/* Meta row */}
        <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-neutral-800">
          {episode.airdate && (
            <div>
              <p className="font-mono text-xs text-neutral-600 uppercase tracking-widest">Air Date</p>
              <p className="font-body text-neutral-300 mt-0.5">{episode.airdate}</p>
            </div>
          )}
          {episode.runtime && (
            <div>
              <p className="font-mono text-xs text-neutral-600 uppercase tracking-widest">Runtime</p>
              <p className="font-body text-neutral-300 mt-0.5">{episode.runtime} min</p>
            </div>
          )}
          {rating && (
            <div>
              <p className="font-mono text-xs text-neutral-600 uppercase tracking-widest">Rating</p>
              <p className="font-body text-red-500 mt-0.5 text-lg">★ {rating.toFixed(1)} / 10</p>
            </div>
          )}
          {episode.airtime && (
            <div>
              <p className="font-mono text-xs text-neutral-600 uppercase tracking-widest">Air Time</p>
              <p className="font-body text-neutral-300 mt-0.5">{episode.airtime}</p>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="mb-10">
          <h2 className="font-display text-2xl text-neutral-200 mb-4">Episode Summary</h2>
          <p className="font-body text-neutral-400 text-lg leading-relaxed">{summary}</p>
        </div>

        {/* Navigation buttons */}
        <div className="flex flex-wrap gap-4">
          {seasonId && (
            <Link
              to={`/seasons/${seasonId}/episodes`}
              className="px-6 py-3 border border-red-800 text-red-500 hover:bg-red-950/40
                         font-mono text-sm tracking-widest uppercase rounded transition-colors"
            >
              ← Back to Season {episode.season}
            </Link>
          )}
          <Link
            to="/seasons"
            className="px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300
                       font-mono text-sm tracking-widest uppercase rounded transition-colors"
          >
            All Seasons
          </Link>
        </div>
      </div>
    </div>
  );
}
