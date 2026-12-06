import { WRITING_TONES } from '../../constants/emailOptions.js';

export function ToneSelector({ value, onChange, disabled = false }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Writing Tone
        </label>
        <span className="text-xs text-zinc-500">
          {WRITING_TONES.find((t) => t.id === value)?.description}
        </span>
      </div>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Writing tone">
        {WRITING_TONES.map((tone) => {
          const isSelected = value === tone.id;
          return (
            <button
              key={tone.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(tone.id)}
              title={tone.description}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-violet-500/50 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? 'border-violet-500 bg-violet-600/20 text-violet-200 shadow-[0_0_15px_rgba(139,92,246,0.18)]'
                  : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {tone.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
