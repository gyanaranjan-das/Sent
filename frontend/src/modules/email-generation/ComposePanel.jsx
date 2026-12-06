import { Loader2, RefreshCw, Sparkles, Wand2 } from 'lucide-react';
import { Button } from '../../components/ui/button.jsx';
import { IMPROVEMENT_MODES, QUICK_EXAMPLES } from '../../constants/emailOptions.js';
import { LengthSelector } from '../length-control/LengthSelector.jsx';
import { PersonaSelector } from '../personas/PersonaSelector.jsx';
import { ToneSelector } from '../tone-selection/ToneSelector.jsx';

export function ComposePanel({
  activeMode,
  officialPersonas,
  customPersonas,
  selectedPersonaId,
  selectedPersona,
  onSelectPersona,
  description,
  onDescriptionChange,
  context,
  onContextChange,
  draftSubject,
  onDraftSubjectChange,
  draftBody,
  onDraftBodyChange,
  improvementMode,
  onImprovementModeChange,
  improvementInstructions,
  onImprovementInstructionsChange,
  tone,
  onToneChange,
  length,
  onLengthChange,
  isBusy,
  onGenerate,
  onImprove,
  onRewrite,
  onApplyExample,
}) {
  const isWrite = activeMode === 'write';
  const isImprove = activeMode === 'improve';
  const isRewrite = activeMode === 'rewrite';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isWrite) onGenerate();
    else if (isImprove) onImprove();
    else onRewrite();
  };

  const canSubmit = isWrite
    ? description.trim().length >= 5 && !isBusy
    : draftBody.trim().length >= 5 && !isBusy;

  const buttonLabel = isWrite
    ? isBusy
      ? 'Crafting your email...'
      : 'Generate Email'
    : isImprove
      ? isBusy
        ? 'Improving draft...'
        : 'Improve Email'
      : isBusy
        ? 'Rewriting email...'
        : 'Rewrite Email';

  const ActionIcon = isWrite ? Sparkles : isImprove ? Wand2 : RefreshCw;

  return (
    <section className="flex flex-col rounded-2xl border border-[#262D38]/40 bg-[#262D38]/15 p-5 shadow-xl backdrop-blur-sm sm:p-6">
      <div className="mb-4 border-b border-[#262D38]/35 pb-3">
        <h2 className="font-display text-sm font-semibold text-[#F0F4F8]">
          {isWrite
            ? 'Write a New Email'
            : isImprove
              ? 'Improve Existing Draft'
              : 'Rewrite Email Style'}
        </h2>
        <p className="mt-0.5 text-xs text-[#94A3B8]/80">
          {isWrite
            ? 'Describe your intent in natural language.'
            : isImprove
              ? 'Fix grammar, clarity, and phrasing while preserving meaning.'
              : 'Transform tone and length without changing facts.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5">
        <PersonaSelector
          officialPersonas={officialPersonas}
          customPersonas={customPersonas}
          selectedPersonaId={selectedPersonaId}
          selectedPersona={selectedPersona}
          onSelectPersona={onSelectPersona}
          disabled={isBusy}
        />

        {isWrite ? (
          <>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="description-input"
                  className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90"
                >
                  Describe the email you want to write
                </label>
                <span className="text-[11px] text-[#94A3B8]/75">{description.length}/2500</span>
              </div>
              <textarea
                id="description-input"
                rows={5}
                value={description}
                onChange={(e) => onDescriptionChange(e.target.value)}
                disabled={isBusy}
                maxLength={2500}
                placeholder="Describe the email you want to write..."
                className="w-full resize-none rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-3 text-sm leading-relaxed text-[#F0F4F8] placeholder-[#94A3B8]/45 transition focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:opacity-60"
              />

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-medium text-[#94A3B8]/80">Try:</span>
                {QUICK_EXAMPLES.map((example) => (
                  <button
                    key={example.label}
                    type="button"
                    disabled={isBusy}
                    onClick={() => onApplyExample(example)}
                    className="rounded-md border border-[#262D38]/45 bg-[#0B0E13]/75 px-2 py-1 text-[11px] font-medium text-[#94A3B8] transition hover:border-[#3B82F6] hover:text-[#F0F4F8] disabled:opacity-50"
                  >
                    {example.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="context-input"
                className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90"
              >
                Additional Context <span className="font-normal opacity-75">(Optional)</span>
              </label>
              <input
                id="context-input"
                type="text"
                value={context}
                onChange={(e) => onContextChange(e.target.value)}
                disabled={isBusy}
                maxLength={1500}
                placeholder="Recipient role, organization, or key points..."
                className="w-full rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-2.5 text-sm text-[#F0F4F8] placeholder-[#94A3B8]/45 transition focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:opacity-60"
              />
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <label
                htmlFor="draft-subject-input"
                className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90"
              >
                Existing Subject <span className="font-normal opacity-75">(Optional)</span>
              </label>
              <input
                id="draft-subject-input"
                type="text"
                value={draftSubject}
                onChange={(e) => onDraftSubjectChange(e.target.value)}
                disabled={isBusy}
                maxLength={300}
                placeholder="Paste existing subject line..."
                className="w-full rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-2.5 text-sm text-[#F0F4F8] placeholder-[#94A3B8]/45 transition focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:opacity-60"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="draft-body-input"
                  className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90"
                >
                  Original Email Body
                </label>
                <span className="text-[11px] text-[#94A3B8]/75">{draftBody.length}/10000</span>
              </div>
              <textarea
                id="draft-body-input"
                rows={5}
                value={draftBody}
                onChange={(e) => onDraftBodyChange(e.target.value)}
                disabled={isBusy}
                maxLength={10000}
                placeholder="Paste your existing email draft here..."
                className="w-full resize-none rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-3 text-sm leading-relaxed text-[#F0F4F8] placeholder-[#94A3B8]/45 transition focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:opacity-60"
              />
            </div>

            {isImprove && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90">
                    Improvement Focus
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {IMPROVEMENT_MODES.map((mode) => {
                      const isSelected = improvementMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          disabled={isBusy}
                          onClick={() => onImprovementModeChange(mode.id)}
                          className={`rounded-xl border px-3 py-2 text-left transition ${
                            isSelected
                              ? 'border-[#3B82F6] bg-[#3B82F6]/20 text-[#F0F4F8]'
                              : 'border-[#262D38]/40 bg-[#0B0E13]/65 text-[#94A3B8]/85 hover:bg-[#262D38]/25 hover:text-[#F0F4F8]'
                          }`}
                        >
                          <div className="text-xs font-semibold">{mode.label}</div>
                          <div className="mt-0.5 text-[11px] opacity-80">{mode.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="improvement-instructions"
                    className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]/90"
                  >
                    Custom Instructions <span className="font-normal opacity-75">(Optional)</span>
                  </label>
                  <input
                    id="improvement-instructions"
                    type="text"
                    value={improvementInstructions}
                    onChange={(e) => onImprovementInstructionsChange(e.target.value)}
                    disabled={isBusy}
                    maxLength={1000}
                    placeholder="e.g., Make it more respectful and remove repetition..."
                    className="w-full rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-2.5 text-sm text-[#F0F4F8] placeholder-[#94A3B8]/45 transition focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:opacity-60"
                  />
                </div>
              </>
            )}
          </>
        )}

        <ToneSelector value={tone} onChange={onToneChange} disabled={isBusy} />
        {(isWrite || isRewrite) && (
          <LengthSelector value={length} onChange={onLengthChange} disabled={isBusy} />
        )}

        <div className="mt-auto pt-2">
          <Button type="submit" variant="primary" size="lg" disabled={!canSubmit} className="w-full">
            {isBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ActionIcon className="h-4 w-4" />
            )}
            {buttonLabel}
          </Button>
        </div>
      </form>
    </section>
  );
}
