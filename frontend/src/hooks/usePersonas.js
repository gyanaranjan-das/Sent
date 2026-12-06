import { useCallback, useEffect, useMemo, useState } from 'react';
import { personaService } from '../services/personaService.js';

const STORAGE_KEY = 'sent_custom_personas_v1';

const loadStoredCustomPersonas = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function usePersonas() {
  const [officialPersonas, setOfficialPersonas] = useState([]);
  const [customPersonas, setCustomPersonas] = useState(loadStoredCustomPersonas);
  const [selectedPersonaId, setSelectedPersonaId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    personaService
      .listOfficial()
      .then((res) => {
        if (mounted && Array.isArray(res?.data)) {
          setOfficialPersonas(res.data);
        }
      })
      .catch(() => {
        // Keep empty list silently if backend is offline
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customPersonas));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPersonas]);

  const selectedPersona = useMemo(() => {
    if (!selectedPersonaId) return null;
    return (
      officialPersonas.find((p) => p.id === selectedPersonaId) ||
      customPersonas.find((p) => p.id === selectedPersonaId) ||
      null
    );
  }, [selectedPersonaId, officialPersonas, customPersonas]);

  const createCustomPersona = useCallback(async (payload) => {
    const localRecord = {
      ...payload,
      id: `custom_${Date.now().toString(36)}`,
      isOfficial: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      const res = await personaService.createCustom(payload);
      const saved = res?.data || localRecord;
      setCustomPersonas((prev) => [saved, ...prev]);
      return saved;
    } catch (err) {
      // If network is offline, still allow prototype localStorage save; rethrow validation errors
      if (err?.code === 'NETWORK_ERROR') {
        setCustomPersonas((prev) => [localRecord, ...prev]);
        return localRecord;
      }
      throw err;
    }
  }, []);

  const updateCustomPersona = useCallback(async (id, payload) => {
    const updateLocal = (nextData) => {
      setCustomPersonas((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, ...nextData, id, isOfficial: false, updatedAt: new Date().toISOString() }
            : item
        )
      );
    };

    try {
      const res = await personaService.updateCustom(id, payload);
      const updated = res?.data || { ...payload, id };
      updateLocal(updated);
      return updated;
    } catch (err) {
      if (err?.code === 'NETWORK_ERROR' || err?.status === 404) {
        updateLocal(payload);
        return { ...payload, id };
      }
      throw err;
    }
  }, []);

  const deleteCustomPersona = useCallback(
    async (id) => {
      try {
        await personaService.deleteCustom(id);
      } catch (err) {
        if (err?.code !== 'NETWORK_ERROR' && err?.status !== 404) {
          throw err;
        }
      }
      setCustomPersonas((prev) => prev.filter((item) => item.id !== id));
      if (selectedPersonaId === id) {
        setSelectedPersonaId('');
      }
    },
    [selectedPersonaId]
  );

  const submitPersonaRequest = useCallback(async (payload) => {
    const res = await personaService.submitRequest(payload);
    return res.data;
  }, []);

  const getAiPersonaPayload = useCallback(() => {
    if (!selectedPersona) return {};
    if (selectedPersona.isOfficial) {
      return { personaId: selectedPersona.id };
    }
    return { persona: selectedPersona };
  }, [selectedPersona]);

  return {
    officialPersonas,
    customPersonas,
    selectedPersonaId,
    selectedPersona,
    setSelectedPersonaId,
    isLoading,
    createCustomPersona,
    updateCustomPersona,
    deleteCustomPersona,
    submitPersonaRequest,
    getAiPersonaPayload,
  };
}
