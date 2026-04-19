import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchShowInfo, fetchAllEpisodes, stripHtml, SHOW_IDS } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function HomePage() {
  const [show, setShow]       = useState(null);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // Load show data and compute stats
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [showData, episodes] = await Promise.all([
        fetchShowInfo(SHOW_IDS.dexter),
        fetchAllEpisodes(SHOW_IDS.dexter),
      ]);
      setShow(showData);
      // Compute simple stats from episodes
      const seasons = [...new Set(episodes.map(e => e.season))];
      const rated   = episodes.filter(e => e.rating?.average);
      const avgRating = rated.length
        ? (rated.reduce((sum, e) => sum + e.rating.average, 0) / rated.length).toFixed(2)
        : 'N/A';
      setStats({ totalEpisodes: episodes.length, totalSeasons: seasons.length, avgRating });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  if (loading) return <LoadingSpinner message="Awakening the Dark Passenger..." />;
  if (error)   return <ErrorMessage message={error} onRetry={loadData} />;

  const summary = stripHtml(show?.summary);

  return (
    <div className="animate-fadeIn">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-[520px] flex items-end overflow-hidden">
        {/* Background image */}
        {show?.image?.original && (
          <img
            src={show.image.original}
            alt="Dexter"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-20"
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/60 to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 pt-24">
          {/* Genre tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {show?.genres?.map(g => (
              <span key={g} className="px-3 py-0.5 bg-red-950/60 border border-red-900/40
                                       font-mono text-xs text-red-400 rounded tracking-widest uppercase">
                {g}
              </span>
            ))}
          </div>

          <h1 className="font-display text-7xl md:text-8xl text-red-700 text-shadow-red tracking-wider mb-2">
            DEXTER
          </h1>
          <p className="font-mono text-red-900 text-sm tracking-widest uppercase mb-6">
            {show?.network?.name} &nbsp;·&nbsp; {show?.premiered?.slice(0, 4)} — {show?.ended?.slice(0, 4) ?? 'Present'}
          </p>

          {/* Tagline */}
          <blockquote className="border-l-2 border-red-800 pl-4 max-w-xl mb-8">
            <p className="font-body italic text-neutral-300 text-xl leading-relaxed">
              "Blood. Sometimes it sets my teeth on edge, other times it helps me control the chaos."
            </p>
            <cite className="font-mono text-xs text-neutral-600 mt-2 block">— Dexter Morgan</cite>
          </blockquote>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="/seasons"
              className="px-8 py-3 bg-red-800 hover:bg-red-700 text-white font-mono text-sm
                         tracking-widest uppercase rounded transition-colors">
              Explore Seasons
            </Link>
            <Link to="/cast"
              className="px-8 py-3 border border-red-800 text-red-500 hover:bg-red-950/40
                         font-mono text-sm tracking-widest uppercase rounded transition-colors">
              Meet the Cast
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats bar ───────────────────────────────────────── */}
      {stats && (
        <section className="bg-neutral-900 border-y border-red-900/20">
          <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-3 divide-x divide-red-900/20">
            {[
              { label: 'Seasons',        value: stats.totalSeasons },
              { label: 'Episodes',       value: stats.totalEpisodes },
              { label: 'Avg Rating',     value: `★ ${stats.avgRating}` },
            ].map(({ label, value }) => (
              <div key={label} className="text-center px-4">
                <p className="font-display text-3xl text-red-700">{value}</p>
                <p className="font-mono text-xs text-neutral-500 tracking-widest uppercase mt-1">{label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── About ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display text-3xl text-neutral-100 mb-6 blood-drip">
              About the Show
            </h2>
            <p className="font-body text-neutral-400 text-lg leading-relaxed mb-6">{summary}</p>

            {/* Show details */}
            <dl className="grid grid-cols-2 gap-4 mt-8">
              {[
                { dt: 'Network',    dd: show?.network?.name },
                { dt: 'Status',     dd: show?.status },
                { dt: 'Premiered',  dd: show?.premiered },
                { dt: 'Language',   dd: show?.language },
                { dt: 'Runtime',    dd: show?.runtime ? `${show.runtime} min` : null },
                { dt: 'Rating',     dd: show?.rating?.average ? `★ ${show.rating.average}` : null },
              ].filter(i => i.dd).map(({ dt, dd }) => (
                <div key={dt}>
                  <dt className="font-mono text-xs text-neutral-600 uppercase tracking-widest">{dt}</dt>
                  <dd className="font-body text-neutral-300 mt-0.5">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick-nav cards */}
          <div className="grid grid-cols-1 gap-4">
            {[
              { to: '/seasons', icon: '📺', title: 'Seasons',  desc: 'Browse all seasons of Dexter and dive into each episode.' },
              { to: '/cast',    icon: '🩸', title: 'Cast',     desc: 'Meet the actors behind Miami\'s most dangerous serial killer.' },
              { to: '/search',  icon: '🔍', title: 'Search',   desc: 'Find any episode by title or keyword instantly.' },
            ].map(({ to, icon, title, desc }) => (
              <Link key={to} to={to}
                className="group flex items-start gap-4 p-5 bg-neutral-900 border border-neutral-800
                           rounded-lg hover:border-red-900/60 card-hover">
                <span className="text-2xl">{icon}</span>
                <div>
                  <h3 className="font-display text-neutral-100 text-lg group-hover:text-red-400 transition-colors">
                    {title}
                  </h3>
                  <p className="text-neutral-500 text-sm mt-1">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
