import { WRITING_TONES } from '../../constants/emailOptions.js';

export function ToneSelector({ value, onChange, disabled = false }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#BAC095]/90">
          Writing Tone
        </label>
        <span className="text-xs text-[#BAC095]/75">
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
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4DE95]/60 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? 'border-[#D4DE95] bg-[#D4DE95] text-[#232615] font-semibold shadow-sm'
                  : 'border-[#636B2F]/50 bg-[#31351F]/70 text-[#BAC095] hover:border-[#D4DE95]/60 hover:bg-[#636B2F]/30'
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
