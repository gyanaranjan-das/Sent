import {
  Columns2,
  Eraser,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  SpellCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/button.jsx';
import { ConfirmDialog } from '../../components/ui/confirm-dialog.jsx';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip.jsx';
import { CopyExportBar } from '../copy-export/CopyExportBar.jsx';

export function EmailEditor({
  subject,
  body,
  originalDraft,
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
  const [confirmAction, setConfirmAction] = useState(null); // null | 'regenerate' | 'reset'
  const [showCompare, setShowCompare] = useState(false);

  const hasContent = Boolean(subject.trim() || body.trim());
  const hasOriginalToCompare = Boolean(originalDraft?.body?.trim());
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const charCount = body.length;

  const handleRegenerateClick = () => {
    if (isEdited) {
      setConfirmAction('regenerate');
      return;
    }
    onRegenerate();
  };

  const handleResetClick = () => {
    if (isEdited) {
      setConfirmAction('reset');
      return;
    }
    onReset();
  };

  return (
    <section className="flex flex-col rounded-2xl border border-[#262D38] bg-[#161B22]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262D38] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-sm font-semibold text-[#F0F4F8]">
            Email Workspace
          </h2>
          {isBusy ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#60A5FA]">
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
              {isEdited ? 'Edited' : 'Ready'}
            </span>
          ) : (
            <span className="rounded-full bg-[#0B0E13] px-2.5 py-0.5 text-[11px] font-medium text-[#94A3B8]">
              Empty
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasOriginalToCompare && hasContent && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowCompare((prev) => !prev)}
            >
              <Columns2 className="h-3.5 w-3.5" />
              {showCompare ? 'Hide Original' : 'Compare Original'}
            </Button>
          )}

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
                onClick={handleRegenerateClick}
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
            onClick={handleResetClick}
            className="hover:text-rose-300"
          >
            <Eraser className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-[#262D38] bg-[#0B0E13]/60 px-5 py-2.5 sm:px-6">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
          Quick Refine:
        </span>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('grammar')}
          className="inline-flex items-center gap-1 rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#F0F4F8] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SpellCheck className="h-3 w-3 text-[#60A5FA]" />
          Fix Grammar
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('shorten')}
          className="rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#F0F4F8] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Make Shorter
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('expand')}
          className="rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#F0F4F8] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Expand Detail
        </button>
        <button
          type="button"
          disabled={!body.trim() || isBusy}
          onClick={() => onQuickRefine('rewrite')}
          className="inline-flex items-center gap-1 rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#F0F4F8] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles className="h-3 w-3 text-[#60A5FA]" />
          Apply {activeTone} Tone
        </button>
        {onTransferToImprove && (
          <button
            type="button"
            disabled={!body.trim() || isBusy}
            onClick={onTransferToImprove}
            className="ml-auto rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#60A5FA] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open in Improve →
          </button>
        )}
        {onTransferToRewrite && (
          <button
            type="button"
            disabled={!body.trim() || isBusy}
            onClick={onTransferToRewrite}
            className="rounded-md border border-[#262D38] bg-[#161B22] px-2.5 py-1 text-[11px] font-medium text-[#60A5FA] transition-colors hover:border-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open in Rewrite →
          </button>
        )}
      </div>

      {showCompare && hasOriginalToCompare && (
        <div className="border-b border-[#262D38] bg-[#0B0E13] px-5 py-4 sm:px-6">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
            Original Draft (For Comparison)
          </div>
          {originalDraft.subject && (
            <div className="mt-2 text-xs font-medium text-[#F0F4F8]">
              Subject: {originalDraft.subject}
            </div>
          )}
          <div className="mt-1.5 max-h-36 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed text-[#94A3B8]">
            {originalDraft.body}
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <label
            htmlFor="editor-subject"
            className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]"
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
            className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-2.5 text-sm font-medium text-[#F0F4F8] placeholder-[#94A3B8]/45 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/25 disabled:opacity-60"
          />
        </div>

        <div className="flex flex-1 flex-col space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="editor-body"
              className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]"
            >
              Email Body
            </label>
            <span className="text-[11px] text-[#94A3B8]">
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
            className="w-full flex-1 resize-y rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-3.5 text-sm leading-relaxed text-[#F0F4F8] placeholder-[#94A3B8]/45 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/25 disabled:opacity-60"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262D38] bg-[#0B0E13]/60 px-5 py-4 sm:px-6">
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

      <ConfirmDialog
        open={Boolean(confirmAction)}
        onOpenChange={(open) => !open && setConfirmAction(null)}
        title={confirmAction === 'regenerate' ? 'Replace Manual Edits?' : 'Reset Editor?'}
        description={
          confirmAction === 'regenerate'
            ? 'Generating a new variation will replace your current manual edits.'
            : 'This will clear the current subject and email body.'
        }
        confirmLabel={confirmAction === 'regenerate' ? 'Regenerate' : 'Reset'}
        onConfirm={() => {
          if (confirmAction === 'regenerate') onRegenerate();
          else onReset();
        }}
      />
    </section>
  );
}
