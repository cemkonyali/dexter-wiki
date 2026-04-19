import { Link } from 'react-router-dom';
import { stripHtml } from '../services/api';

// Renders a single episode card in the episode listing grid
export default function EpisodeCard({ episode }) {
  const summary = stripHtml(episode.summary);

  // Format the episode rating stars
  const rating = episode.rating?.average;

  return (
    <Link
      to={`/episodes/${episode.id}`}
      className="group block bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden
                 card-hover hover:border-red-900/60"
    >
      {/* Thumbnail */}
      <div className="relative h-40 bg-neutral-800 overflow-hidden">
        {episode.image?.medium ? (
          <img
            src={episode.image.medium}
            alt={episode.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-900 to-red-950/10">
            <span className="font-mono text-neutral-700 text-xs tracking-widest uppercase">No Image</span>
          </div>
        )}
        {/* Episode number badge */}
        <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-0.5 rounded font-mono text-xs text-neutral-400">
          S{String(episode.season).padStart(2,'0')}E{String(episode.number).padStart(2,'0')}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-neutral-100 text-base group-hover:text-red-400
                       transition-colors leading-tight mb-1 line-clamp-2">
          {episode.name}
        </h3>

        {/* Airdate + rating */}
        <div className="flex items-center justify-between mb-2">
          {episode.airdate && (
            <span className="font-mono text-xs text-neutral-600">
              {episode.airdate}
            </span>
          )}
          {rating && (
            <span className="font-mono text-xs text-red-700">
              ★ {rating.toFixed(1)}
            </span>
          )}
        </div>

        {/* Summary */}
        <p className="text-neutral-500 text-sm line-clamp-2 leading-relaxed">
          {summary}
        </p>
      </div>
    </Link>
  );
}
