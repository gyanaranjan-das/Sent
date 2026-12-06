import { Check, Copy, FileText, Mail } from 'lucide-react';
import { Button } from '../../components/ui/button.jsx';
import { useClipboard } from '../../hooks/useClipboard.js';
import { formatFullEmail } from '../../utils/validation.js';

export function CopyExportBar({ subject, body }) {
  const { copiedKey, copy } = useClipboard();
  const hasContent = Boolean(subject.trim() || body.trim());
  const fullEmail = formatFullEmail(subject, body);

  const buttons = [
    { key: 'subject', label: 'Copy Subject', icon: FileText, text: subject },
    { key: 'body', label: 'Copy Body', icon: Copy, text: body },
    { key: 'all', label: 'Copy Full Email', icon: Mail, text: fullEmail },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {buttons.map(({ key, label, icon: Icon, text }) => {
        const isCopied = copiedKey === key;
        return (
          <Button
            key={key}
            variant="secondary"
            size="sm"
            disabled={!hasContent}
            onClick={() => copy(key, text, label)}
          >
            {isCopied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Icon className="h-3.5 w-3.5 text-zinc-400" />
            )}
            {isCopied ? 'Copied' : label}
          </Button>
        );
      })}
    </div>
  );
}
