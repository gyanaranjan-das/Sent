import { useCallback, useState } from 'react';
import { emailDeliveryService } from '../services/emailDeliveryService.js';
import { sendFormSchema } from '../utils/validation.js';

export function useEmailDelivery() {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(null);

  const send = useCallback(async ({ to, subject, body }) => {
    const parsed = sendFormSchema.safeParse({ to, subject, body });
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message || 'Invalid recipient or email content.';
      setError(message);
      throw new Error(message);
    }

    setIsSending(true);
    setError(null);
    try {
      const response = await emailDeliveryService.sendEmail(parsed.data);
      return response.data;
    } catch (err) {
      const message = err?.message || 'Failed to send email.';
      setError(message);
      throw err;
    } finally {
      setIsSending(false);
    }
  }, []);

  return { isSending, error, send, clearError: () => setError(null) };
}
