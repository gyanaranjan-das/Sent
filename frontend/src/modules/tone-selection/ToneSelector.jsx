import { WRITING_TONES } from '../../constants/emailOptions.js';

export function ToneSelector({ value, onChange, disabled = false }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#BDDDFC]/90">
          Writing Tone
        </label>
        <span className="text-xs text-[#BDDDFC]/75">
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
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#88BDF2]/60 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? 'border-[#88BDF2] bg-[#88BDF2] text-[#1D2935] font-semibold shadow-sm'
                  : 'border-[#6A89A7]/50 bg-[#2C3A47]/70 text-[#BDDDFC] hover:border-[#88BDF2]/60 hover:bg-[#6A89A7]/30'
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
