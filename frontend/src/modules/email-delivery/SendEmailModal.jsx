import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '../../components/ui/button.jsx';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog.jsx';
import { sendFormSchema } from '../../utils/validation.js';

export function SendEmailModal({
  isOpen,
  onClose,
  subject,
  body,
  isDeliveryConfigured,
  isSending,
  onSend,
}) {
  const [recipient, setRecipient] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [deliveryId, setDeliveryId] = useState(null);

  const isValidEmail = sendFormSchema.shape.to.safeParse(recipient).success;

  const handleClose = () => {
    if (isSending) return;
    setStatus('idle');
    setErrorMessage('');
    setDeliveryId(null);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail || isSending) return;

    setStatus('idle');
    setErrorMessage('');

    try {
      const result = await onSend({
        to: recipient.trim(),
        subject: subject.trim(),
        body: body.trim(),
      });
      setDeliveryId(result?.id || null);
      setStatus('success');
      toast.success('Email accepted by delivery provider.');
    } catch (error) {
      const msg = error?.message || 'Failed to send email.';
      setErrorMessage(msg);
      setStatus('error');
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent disableClose={isSending}>
        <DialogTitle>Send Email via Resend</DialogTitle>
        <DialogDescription>
          Review the recipient and content below. Emails are only sent when you confirm.
        </DialogDescription>

        {!isDeliveryConfigured && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Resend credentials are not configured on the backend yet. Add{' '}
              <code className="rounded bg-zinc-950/60 px-1 py-0.5">RESEND_API_KEY</code> and{' '}
              <code className="rounded bg-zinc-950/60 px-1 py-0.5">RESEND_FROM_EMAIL</code> to{' '}
              <code className="rounded bg-zinc-950/60 px-1 py-0.5">backend/.env</code> to enable live delivery.
            </span>
          </div>
        )}

        {status === 'success' ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-semibold">Email accepted by delivery provider</p>
                <p className="mt-1 text-xs text-emerald-300/80">
                  Submitted to <span className="font-medium text-emerald-100">{recipient}</span>
                  {deliveryId ? ` (ID: ${deliveryId})` : ''}.
                </p>
              </div>
            </div>
            <Button variant="light" size="md" onClick={handleClose} className="w-full py-2.5">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="recipient-email"
                className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Recipient Email
              </label>
              <input
                id="recipient-email"
                type="email"
                required
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                disabled={isSending}
                placeholder="recipient@company.com"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="space-y-1.5 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
              <div className="text-xs font-medium text-zinc-400">
                Subject: <span className="text-zinc-100">{subject}</span>
              </div>
              <div className="max-h-32 overflow-y-auto whitespace-pre-wrap border-t border-zinc-800/80 pt-2 text-xs leading-relaxed text-zinc-300">
                {body}
              </div>
            </div>

            {status === 'error' && errorMessage && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <Button variant="secondary" size="md" onClick={handleClose} disabled={isSending}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={!isValidEmail || isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Confirm &amp; Send
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
