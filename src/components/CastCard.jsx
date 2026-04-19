// components/CastCard.jsx
// Displays a cast member with their character name

export default function CastCard({ member }) {
  const { person, character } = member;

  return (
    <div className="group bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden
                    card-hover hover:border-red-900/60">
      {/* Photo */}
      <div className="relative h-56 bg-neutral-800 overflow-hidden">
        {person.image?.medium ? (
          <img
            src={person.image.medium}
            alt={person.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500
                       grayscale group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-900 to-red-950/20">
            <svg className="w-16 h-16 text-neutral-700" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </div>
        )}
        {/* Red overlay on hover */}
        <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/10 transition-colors duration-300" />
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="font-display text-neutral-100 text-base leading-tight">{person.name}</p>
        <p className="font-mono text-xs text-red-700 mt-1 tracking-wide">as {character.name}</p>
        {person.birthday && (
          <p className="font-mono text-xs text-neutral-600 mt-2">
            Born: {person.birthday}
          </p>
        )}
        {person.country?.name && (
          <p className="font-mono text-xs text-neutral-700">
            {person.country.name}
          </p>
        )}
      </div>
    </div>
  );
}
