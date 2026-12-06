import { UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PersonaSelector({
  officialPersonas = [],
  customPersonas = [],
  selectedPersonaId,
  selectedPersona,
  onSelectPersona,
  disabled = false,
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="persona-selector"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#BAC095]/90"
        >
          <UserCheck className="h-3.5 w-3.5 text-[#D4DE95]" />
          Writing Persona
        </label>
        <Link
          to="/app/personas"
          className="text-[11px] font-medium text-[#D4DE95] transition hover:text-[#BAC095]"
        >
          Manage / Request →
        </Link>
      </div>

      <select
        id="persona-selector"
        value={selectedPersonaId}
        onChange={(e) => onSelectPersona(e.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border border-[#636B2F]/45 bg-[#31351F]/90 px-3.5 py-2.5 text-xs font-medium text-[#F7F9EE] transition focus:border-[#D4DE95] focus:outline-none focus:ring-2 focus:ring-[#D4DE95]/30 disabled:opacity-60"
      >
        <option value="">Default Writing Assistant (No Persona)</option>
        {customPersonas.length > 0 && (
          <optgroup label="My Custom Personas">
            {customPersonas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.role}
              </option>
            ))}
          </optgroup>
        )}
        {officialPersonas.length > 0 && (
          <optgroup label="SENT Official Personas">
            {officialPersonas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.role}
              </option>
            ))}
          </optgroup>
        )}
      </select>

      {selectedPersona && (
        <p className="text-[11px] leading-snug text-[#BAC095]/80">
          Active: <span className="font-semibold text-[#F7F9EE]">{selectedPersona.name}</span> (
          {selectedPersona.writingStyle} style)
        </p>
      )}
    </div>
  );
}
