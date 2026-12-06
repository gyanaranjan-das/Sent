import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';

export function useClipboard() {
  const [copiedKey, setCopiedKey] = useState(null);

  const copy = useCallback(async (key, text, label) => {
    if (!text || !text.trim()) {
      toast.error(`Nothing to copy for ${label}.`);
      return false;
    }

    if (!navigator?.clipboard?.writeText) {
      toast.error('Clipboard access is unavailable in this browser context.');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} copied to clipboard.`);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
      return true;
    } catch {
      toast.error('Clipboard permission denied. Please copy manually.');
      return false;
    }
  }, []);

  return { copiedKey, copy };
}
