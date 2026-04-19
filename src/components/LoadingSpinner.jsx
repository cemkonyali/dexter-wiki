// components/LoadingSpinner.jsx
// Displays a blood-drop themed loading animation

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6 animate-fadeIn">
      {/* Animated blood drop */}
      <div className="relative">
        <svg
          width="48" height="60"
          viewBox="0 0 48 60"
          className="animate-bounce"
          style={{ animationDuration: '1.2s' }}
        >
          <path
            d="M24 4 C24 4 4 28 4 38 C4 49.046 13.058 56 24 56 C34.942 56 44 49.046 44 38 C44 28 24 4 24 4Z"
            fill="#c21212"
            opacity="0.9"
          />
          <path
            d="M24 16 C24 16 12 30 12 38 C12 43.523 17.477 47 24 47"
            stroke="#ff6b6b"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.4"
          />
        </svg>
      </div>
      <p className="font-mono text-sm text-red-800 tracking-widest uppercase">{message}</p>
    </div>
  );
}
