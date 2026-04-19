import { Link } from 'react-router-dom';
import { stripHtml } from '../services/api';

// Displays a single season as a card
export default function SeasonCard({ season }) {
  const summary = stripHtml(season.summary);

  return (
    <Link
      to={`/seasons/${season.id}/episodes`}
      className="group block bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden
                 card-hover hover:border-red-900/60"
    >
      {/* Season image or fallback */}
      <div className="relative h-48 bg-neutral-800 overflow-hidden">
        {season.image?.medium ? (
          <img
            src={season.image.medium}
            alt={`Season ${season.number}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-900 to-red-950/20">
            <span className="font-display text-6xl text-red-900/50">{season.number}</span>
          </div>
        )}
        {/* Season badge */}
        <div className="absolute top-3 left-3 bg-red-900/90 px-3 py-1 rounded font-mono text-xs
                        text-red-100 tracking-widest uppercase">
          Season {season.number}
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-display text-neutral-200 text-lg">
            {season.name || `Season ${season.number}`}
          </span>
          <span className="font-mono text-xs text-neutral-500">
            {season.episodeOrder ?? '?'} eps
          </span>
        </div>

        {/* Premiere date */}
        {season.premiereDate && (
          <p className="font-mono text-xs text-red-800 mb-3">
            {new Date(season.premiereDate).getFullYear()}
            {season.endDate && ` — ${new Date(season.endDate).getFullYear()}`}
          </p>
        )}

        {/* Summary snippet */}
        {summary && summary !== 'No description available.' && (
          <p className="text-neutral-500 text-sm line-clamp-3 leading-relaxed">
            {summary}
          </p>
        )}

        {/* CTA */}
        <div className="mt-4 flex items-center gap-1 text-red-700 group-hover:text-red-500
                        font-mono text-xs tracking-widest uppercase transition-colors">
          View Episodes
          <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none"
               stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    </Link>
  );
}
