// components/ErrorMessage.jsx
// Displays an error state with retry option

export default function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fadeIn">
      <div className="text-red-700 text-5xl font-display">⚠</div>
      <p className="font-mono text-red-500 text-sm tracking-wide">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-6 py-2 border border-red-800 text-red-500 font-mono text-xs
                     tracking-widest uppercase hover:bg-red-950/40 transition-colors rounded"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
