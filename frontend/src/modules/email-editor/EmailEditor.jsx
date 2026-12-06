import {
  Eraser,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  SpellCheck,
} from 'lucide-react';
import { Button } from '../../components/ui/button.jsx';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip.jsx';
import { CopyExportBar } from '../copy-export/CopyExportBar.jsx';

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
  onTransferToImprove,
  onTransferToRewrite,
  onReset,
  onOpenSendModal,
  activeTone,
}) {
  const hasContent = Boolean(subject.trim() || body.trim());
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const charCount = body.length;

  const handleSafeRegenerate = () => {
    if (isEdited && !window.confirm('Replace your manual edits with a regenerated draft?')) {
      return;
    }
    onRegenerate();
  };

  const handleSafeReset = () => {
    if (isEdited && !window.confirm('Discard your manual edits and reset the editor?')) {
      return;
    }
    onReset();
  };

  return (
    <section className="flex flex-col rounded-2xl border border-[#6A89A7]/40 bg-[#6A89A7]/15 shadow-xl backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6A89A7]/35 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-sm font-semibold text-[#F4F8FD]">
            Email Workspace
          </h2>
          {isBusy ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#88BDF2]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#BDDDFC]">
              <Loader2 className="h-3 w-3 animate-spin" />
              Writing...
            </span>
          ) : hasContent ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isEdited
                  ? 'bg-amber-400/20 text-amber-200'
                  : 'bg-[#88BDF2]/20 text-[#BDDDFC]'
              }`}
            >
              {isEdited ? 'Edited' : 'AI Ready'}
            </span>
          ) : (
            <span className="rounded-full bg-[#2C3A47] px-2.5 py-0.5 text-[11px] font-medium text-[#BDDDFC]/75">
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
                onClick={handleSafeRegenerate}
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
            onClick={handleSafeReset}
            className="hover:text-rose-300"
          >
            <Eraser className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-[#6A89A7]/30 bg-[#2C3A47]/55 px-5 py-2.5 sm:px-6">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#BDDDFC]/75">
          Quick Refine:
        </span>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('grammar')}
          className="inline-flex items-center gap-1 rounded-md border border-[#6A89A7]/40 bg-[#384959]/80 px-2.5 py-1 text-[11px] font-medium text-[#F4F8FD] transition hover:border-[#88BDF2] hover:text-[#BDDDFC] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SpellCheck className="h-3 w-3 text-[#88BDF2]" />
          Fix Grammar
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('shorten')}
          className="rounded-md border border-[#6A89A7]/40 bg-[#384959]/80 px-2.5 py-1 text-[11px] font-medium text-[#F4F8FD] transition hover:border-[#88BDF2] hover:text-[#BDDDFC] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Make Shorter
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('expand')}
          className="rounded-md border border-[#6A89A7]/40 bg-[#384959]/80 px-2.5 py-1 text-[11px] font-medium text-[#F4F8FD] transition hover:border-[#88BDF2] hover:text-[#BDDDFC] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Expand Detail
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('rewrite')}
          className="inline-flex items-center gap-1 rounded-md border border-[#6A89A7]/40 bg-[#384959]/80 px-2.5 py-1 text-[11px] font-medium text-[#F4F8FD] transition hover:border-[#88BDF2] hover:text-[#BDDDFC] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles className="h-3 w-3 text-[#88BDF2]" />
          Apply {activeTone} Tone
        </button>
        {onTransferToImprove && (
          <button
            type="button"
            disabled={!body.trim() || isBusy}
            onClick={onTransferToImprove}
            className="ml-auto rounded-md border border-[#6A89A7]/50 bg-[#2C3A47] px-2.5 py-1 text-[11px] font-medium text-[#88BDF2] transition hover:border-[#88BDF2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open in Improve →
          </button>
        )}
        {onTransferToRewrite && (
          <button
            type="button"
            disabled={!body.trim() || isBusy}
            onClick={onTransferToRewrite}
            className="rounded-md border border-[#6A89A7]/50 bg-[#2C3A47] px-2.5 py-1 text-[11px] font-medium text-[#88BDF2] transition hover:border-[#88BDF2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open in Rewrite →
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <label
            htmlFor="editor-subject"
            className="text-xs font-semibold uppercase tracking-wider text-[#BDDDFC]/90"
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
            className="w-full rounded-xl border border-[#6A89A7]/45 bg-[#2C3A47]/90 px-4 py-2.5 text-sm font-medium text-[#F4F8FD] placeholder-[#BDDDFC]/45 transition focus:border-[#88BDF2] focus:outline-none focus:ring-2 focus:ring-[#88BDF2]/30 disabled:opacity-60"
          />
        </div>

        <div className="flex flex-1 flex-col space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="editor-body"
              className="text-xs font-semibold uppercase tracking-wider text-[#BDDDFC]/90"
            >
              Email Body
            </label>
            <span className="text-[11px] text-[#BDDDFC]/75">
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
            className="w-full flex-1 resize-y rounded-xl border border-[#6A89A7]/45 bg-[#2C3A47]/90 px-4 py-3.5 text-sm leading-relaxed text-[#F4F8FD] placeholder-[#BDDDFC]/45 transition focus:border-[#88BDF2] focus:outline-none focus:ring-2 focus:ring-[#88BDF2]/30 disabled:opacity-60"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#6A89A7]/35 bg-[#2C3A47]/55 px-5 py-4 sm:px-6">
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
