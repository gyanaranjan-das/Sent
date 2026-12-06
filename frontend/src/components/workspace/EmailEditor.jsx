import {
  Eraser,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  SpellCheck,
} from 'lucide-react';
import { Button } from '../ui/button.jsx';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.jsx';
import { CopyExportBar } from './CopyExportBar.jsx';

export function EmailEditor({
  subject,
  body,
  onSubjectChange,
  onBodyChange,
  isBusy,
  isEdited,
  hasGeneratedBaseline,
  canRegenerate,
  onRegenerate,
  onRevertToGenerated,
  onQuickRefine,
  onReset,
  onOpenSendModal,
  activeTone,
}) {
  const hasContent = Boolean(subject.trim() || body.trim());
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const charCount = body.length;

  return (
    <section className="flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-900/50 shadow-xl backdrop-blur-sm">
      {/* Editor Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-sm font-semibold text-zinc-100">
            Email Workspace
          </h2>
          {isBusy ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
              <Loader2 className="h-3 w-3 animate-spin" />
              Writing...
            </span>
          ) : hasContent ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isEdited
                  ? 'bg-amber-500/15 text-amber-300'
                  : 'bg-emerald-500/15 text-emerald-300'
              }`}
            >
              {isEdited ? 'Edited' : 'AI Ready'}
            </span>
          ) : (
            <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
              Empty
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isEdited && hasGeneratedBaseline && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={isBusy}
                  onClick={onRevertToGenerated}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Revert
                </Button>
              </TooltipTrigger>
              <TooltipContent>Restore original AI-generated draft</TooltipContent>
            </Tooltip>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="secondary"
                size="sm"
                disabled={!canRegenerate || isBusy}
                onClick={onRegenerate}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isBusy ? 'animate-spin' : ''}`} />
                Regenerate
              </Button>
            </TooltipTrigger>
            <TooltipContent>Generate a fresh variation</TooltipContent>
          </Tooltip>

          <Button
            variant="secondary"
            size="sm"
            disabled={!hasContent || isBusy}
            onClick={onReset}
            className="hover:text-rose-300"
          >
            <Eraser className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Quick AI Refinement Strip */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800/60 bg-zinc-950/40 px-5 py-2.5 sm:px-6">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Quick Refine:
        </span>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('grammar')}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SpellCheck className="h-3 w-3 text-violet-400" />
          Fix Grammar
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('shorten')}
          className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Make Shorter
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('expand')}
          className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Expand Detail
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('rewrite')}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles className="h-3 w-3 text-violet-400" />
          Apply {activeTone} Tone
        </button>
      </div>

      {/* Subject + Body Fields */}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <label
            htmlFor="editor-subject"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
          >
            Subject
          </label>
          <input
            id="editor-subject"
            type="text"
            value={subject}
            onChange={(e) => onSubjectChange(e.target.value)}
            disabled={isBusy}
            placeholder="Generated subject line will appear here..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-sm font-medium text-zinc-100 placeholder-zinc-600 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60"
          />
        </div>

        <div className="flex flex-1 flex-col space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="editor-body"
              className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
            >
              Email Body
            </label>
            <span className="text-[11px] text-zinc-500">
              {wordCount} {wordCount === 1 ? 'word' : 'words'} • {charCount} chars
            </span>
          </div>
          <textarea
            id="editor-body"
            rows={13}
            value={body}
            onChange={(e) => onBodyChange(e.target.value)}
            disabled={isBusy}
            placeholder="Your AI-generated or refined email will appear here. You can edit any part directly before copying or sending."
            className="w-full flex-1 resize-y rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3.5 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60"
          />
        </div>
      </div>

      {/* Footer Actions: Copy + Send */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 bg-zinc-950/40 px-5 py-4 sm:px-6">
        <CopyExportBar subject={subject} body={body} />

        <Button
          variant="light"
          size="md"
          disabled={!subject.trim() || !body.trim() || isBusy}
          onClick={onOpenSendModal}
        >
          <Send className="h-3.5 w-3.5" />
          Send Email
        </Button>
      </div>
    </section>
  );
}
