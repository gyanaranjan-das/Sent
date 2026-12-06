import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Button } from '../../components/ui/button.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs.jsx';
import { IMPROVEMENT_MODES, QUICK_EXAMPLES } from '../../constants/emailOptions.js';
import { LengthSelector } from '../length-control/LengthSelector.jsx';
import { ToneSelector } from '../tone-selection/ToneSelector.jsx';

export function ComposePanel({
  activeTab,
  onTabChange,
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
  tone,
  onToneChange,
  length,
  onLengthChange,
  isBusy,
  onGenerate,
  onImprove,
  onApplyExample,
}) {
  const isGenerateTab = activeTab === 'generate';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isGenerateTab) {
      onGenerate();
    } else {
      onImprove();
    }
  };

  const canSubmit = isGenerateTab
    ? description.trim().length >= 5 && !isBusy
    : draftBody.trim().length >= 5 && !isBusy;

  return (
    <section className="flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl backdrop-blur-sm sm:p-6">
      <Tabs value={activeTab} onValueChange={onTabChange} className="flex flex-1 flex-col">
        <TabsList className="mb-5">
          <TabsTrigger value="generate">
            <Sparkles className="h-3.5 w-3.5" />
            Generate Email
          </TabsTrigger>
          <TabsTrigger value="improve">
            <Wand2 className="h-3.5 w-3.5" />
            Improve / Rewrite
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5">
          <TabsContent value="generate" className="mt-0 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="description-input"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  What do you want to say?
                </label>
                <span className="text-[11px] text-zinc-500">{description.length}/2500</span>
              </div>
              <textarea
                id="description-input"
                rows={5}
                value={description}
                onChange={(e) => onDescriptionChange(e.target.value)}
                disabled={isBusy}
                maxLength={2500}
                placeholder="e.g., Write an email to a software company requesting an internship opportunity in frontend development..."
                className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-3 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              />

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-medium text-zinc-500">Try:</span>
                {QUICK_EXAMPLES.map((example) => (
                  <button
                    key={example.label}
                    type="button"
                    disabled={isBusy}
                    onClick={() => onApplyExample(example)}
                    className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-1 text-[11px] font-medium text-zinc-400 transition hover:border-sky-500/40 hover:text-sky-300 disabled:opacity-50"
                  >
                    {example.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="context-input"
                className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Additional Context <span className="font-normal text-zinc-600">(Optional)</span>
              </label>
              <input
                id="context-input"
                type="text"
                value={context}
                onChange={(e) => onContextChange(e.target.value)}
                disabled={isBusy}
                maxLength={1500}
                placeholder="Recipient name, your role, key skills, or deadline..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              />
            </div>
          </TabsContent>

          <TabsContent value="improve" className="mt-0 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="draft-subject-input"
                className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Existing Subject <span className="font-normal text-zinc-600">(Optional)</span>
              </label>
              <input
                id="draft-subject-input"
                type="text"
                value={draftSubject}
                onChange={(e) => onDraftSubjectChange(e.target.value)}
                disabled={isBusy}
                maxLength={300}
                placeholder="Paste existing subject line..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="draft-body-input"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Existing Email Draft
                </label>
                <span className="text-[11px] text-zinc-500">{draftBody.length}/10000</span>
              </div>
              <textarea
                id="draft-body-input"
                rows={5}
                value={draftBody}
                onChange={(e) => onDraftBodyChange(e.target.value)}
                disabled={isBusy}
                maxLength={10000}
                placeholder="Paste your rough draft or email content here to fix grammar, improve clarity, or rewrite in a new tone..."
                className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-3 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Refinement Goal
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
                          ? 'border-sky-500 bg-sky-500/15 text-sky-100'
                          : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-semibold">{mode.label}</div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">{mode.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          <ToneSelector value={tone} onChange={onToneChange} disabled={isBusy} />
          <LengthSelector value={length} onChange={onLengthChange} disabled={isBusy} />

          <div className="mt-auto pt-2">
            <Button type="submit" variant="primary" size="lg" disabled={!canSubmit} className="w-full">
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isGenerateTab ? 'Generating Email...' : 'Refining Draft...'}
                </>
              ) : (
                <>
                  {isGenerateTab ? <Sparkles className="h-4 w-4" /> : <Wand2 className="h-4 w-4" />}
                  {isGenerateTab ? 'Generate Email' : 'Improve & Rewrite Email'}
                </>
              )}
            </Button>
          </div>
        </form>
      </Tabs>
    </section>
  );
}
