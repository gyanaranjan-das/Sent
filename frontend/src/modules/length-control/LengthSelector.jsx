import { EMAIL_LENGTHS } from '../../constants/emailOptions.js';

export function LengthSelector({ value, onChange, disabled = false }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#BAC095]/90">
          Email Length
        </label>
        <span className="text-xs text-[#BAC095]/75">
          {EMAIL_LENGTHS.find((l) => l.id === value)?.hint}
        </span>
      </div>

      <div
        className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#636B2F]/45 bg-[#31351F]/80 p-1"
        role="radiogroup"
        aria-label="Email length"
      >
        {EMAIL_LENGTHS.map((length) => {
          const isSelected = value === length.id;
          return (
            <button
              key={length.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(length.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4DE95]/60 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? 'bg-[#D4DE95] font-semibold text-[#232615] shadow-sm'
                  : 'text-[#BAC095] hover:bg-[#636B2F]/25'
              }`}
            >
              {length.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
