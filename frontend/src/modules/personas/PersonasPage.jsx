import { Check, Edit2, Plus, Send, Sparkles, Trash2, UserPlus, Users } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button.jsx';
import { ConfirmDialog } from '../../components/ui/confirm-dialog.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs.jsx';
import { WRITING_TONES } from '../../constants/emailOptions.js';

const WRITING_STYLES = [
  'professional',
  'formal',
  'conversational',
  'persuasive',
  'concise',
  'technical',
  'friendly',
  'structured',
  'executive',
  'academic',
];

const EMPTY_FORM = {
  name: '',
  role: '',
  description: '',
  writingStyle: 'structured',
  defaultTone: 'professional',
  communicationBehaviorText: '',
  targetAudienceText: '',
  customInstructions: '',
};

export function PersonasPage({
  officialPersonas,
  customPersonas,
  selectedPersonaId,
  onSelectPersona,
  onCreateCustom,
  onUpdateCustom,
  onDeleteCustom,
  onSubmitRequest,
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('library');
  const [searchQuery, setSearchQuery] = useState('');

  // Custom Persona Builder state
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);

  // Request a Persona state
  const [reqForm, setReqForm] = useState({
    personaName: '',
    description: '',
    reason: '',
    additionalDetails: '',
  });
  const [isSubmittingReq, setIsSubmittingReq] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [personaToDelete, setPersonaToDelete] = useState(null);

  const filteredOfficial = officialPersonas.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  const handleUsePersona = (persona) => {
    onSelectPersona(persona.id);
    toast.success(`Selected "${persona.name}" persona.`);
    navigate('/app/write');
  };

  const handleStartEdit = (persona) => {
    setEditingId(persona.id);
    setForm({
      name: persona.name,
      role: persona.role,
      description: persona.description,
      writingStyle: persona.writingStyle || 'professional',
      defaultTone: persona.defaultTone || 'professional',
      communicationBehaviorText: (persona.communicationBehavior || []).join('\n'),
      targetAudienceText: (persona.targetAudience || []).join(', '),
      customInstructions: persona.customInstructions || '',
    });
    setActiveTab('custom');
  };

  const handleSaveCustom = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        role: form.role.trim(),
        description: form.description.trim(),
        writingStyle: form.writingStyle,
        defaultTone: form.defaultTone,
        communicationBehavior: form.communicationBehaviorText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        targetAudience: form.targetAudienceText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        customInstructions: form.customInstructions.trim(),
      };

      if (editingId) {
        await onUpdateCustom(editingId, payload);
        toast.success('Custom persona updated.');
      } else {
        const created = await onCreateCustom(payload);
        onSelectPersona(created.id);
        toast.success('Custom persona created and selected.');
      }
      setEditingId(null);
      setForm(EMPTY_FORM);
    } catch (err) {
      toast.error(err?.message || 'Unable to save persona.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCustom = async (persona) => {
    try {
      await onDeleteCustom(persona.id);
      if (editingId === persona.id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      toast.success('Custom persona deleted.');
    } catch (err) {
      toast.error(err?.message || 'Failed to delete persona.');
    }
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    setIsSubmittingReq(true);
    try {
      const result = await onSubmitRequest({
        personaName: reqForm.personaName.trim(),
        description: reqForm.description.trim(),
        reason: reqForm.reason.trim(),
        additionalDetails: reqForm.additionalDetails.trim(),
      });
      setSubmittedRequest(result);
      setReqForm({ personaName: '', description: '', reason: '', additionalDetails: '' });
      toast.success('Persona request submitted for review.');
    } catch (err) {
      toast.error(err?.message || 'Unable to submit persona request.');
    } finally {
      setIsSubmittingReq(false);
    }
  };

  return (
    <div className="flex-1 space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid-cols-3 border-[#262D38]/40 bg-[#0B0E13]/80">
          <TabsTrigger value="library">
            <Users className="h-3.5 w-3.5" />
            Persona Library ({officialPersonas.length})
          </TabsTrigger>
          <TabsTrigger value="custom">
            <UserPlus className="h-3.5 w-3.5" />
            My Personas ({customPersonas.length})
          </TabsTrigger>
          <TabsTrigger value="request">
            <Send className="h-3.5 w-3.5" />
            Request a Persona
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Official Persona Library */}
        <TabsContent value="library" className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search official personas by role or purpose..."
              className="w-full max-w-sm rounded-xl border border-[#262D38]/45 bg-[#0B0E13]/85 px-3.5 py-2 text-xs text-[#F0F4F8] placeholder-[#94A3B8]/50 focus:border-[#3B82F6] focus:outline-none"
            />
            {selectedPersonaId && (
              <Button variant="secondary" size="sm" onClick={() => onSelectPersona('')}>
                Clear Active Persona
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredOfficial.map((persona) => {
              const isSelected = selectedPersonaId === persona.id;
              return (
                <div
                  key={persona.id}
                  className={`flex flex-col rounded-2xl border p-4 transition ${
                    isSelected
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15'
                      : 'border-[#262D38]/40 bg-[#262D38]/15 hover:border-[#3B82F6]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
                        {persona.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#3B82F6]">{persona.role}</p>
                    </div>
                    <span className="rounded-full border border-[#262D38]/40 bg-[#0B0E13] px-2 py-0.5 text-[10px] font-medium capitalize text-[#94A3B8]">
                      {persona.writingStyle}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#94A3B8]/85">
                    {persona.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#262D38]/30 pt-3">
                    <span className="text-[11px] capitalize text-[#94A3B8]/75">
                      Tone: {persona.defaultTone}
                    </span>
                    <Button
                      variant={isSelected ? 'light' : 'primary'}
                      size="sm"
                      onClick={() => handleUsePersona(persona)}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          Select Persona
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* Tab 2: My Custom Personas */}
        <TabsContent value="custom" className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <form
            onSubmit={handleSaveCustom}
            className="space-y-4 rounded-2xl border border-[#262D38]/40 bg-[#262D38]/15 p-5 xl:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
                {editingId ? 'Edit Custom Persona' : 'Create Custom Persona'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="text-xs text-[#3B82F6] hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="persona-name"
                  className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                >
                  Persona Name *
                </label>
                <input
                  id="persona-name"
                  required
                  minLength={2}
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Technical PM"
                  className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="persona-role"
                  className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                >
                  Role *
                </label>
                <input
                  id="persona-role"
                  required
                  minLength={2}
                  maxLength={100}
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="e.g., Project Manager"
                  className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="persona-description"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Description *
              </label>
              <textarea
                id="persona-description"
                required
                minLength={5}
                maxLength={500}
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What this persona writes..."
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="persona-style"
                  className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                >
                  Writing Style
                </label>
                <select
                  id="persona-style"
                  value={form.writingStyle}
                  onChange={(e) => setForm({ ...form, writingStyle: e.target.value })}
                  className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs capitalize text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
                >
                  {WRITING_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="persona-tone"
                  className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                >
                  Default Tone
                </label>
                <select
                  id="persona-tone"
                  value={form.defaultTone}
                  onChange={(e) => setForm({ ...form, defaultTone: e.target.value })}
                  className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
                >
                  {WRITING_TONES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="persona-behavior"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Communication Behavior (one per line)
              </label>
              <textarea
                id="persona-behavior"
                rows={3}
                value={form.communicationBehaviorText}
                onChange={(e) =>
                  setForm({ ...form, communicationBehaviorText: e.target.value })
                }
                placeholder={'Communicates progress clearly\nHighlights blockers'}
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="persona-audience"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Target Audience (comma-separated, optional)
              </label>
              <input
                id="persona-audience"
                value={form.targetAudienceText}
                onChange={(e) => setForm({ ...form, targetAudienceText: e.target.value })}
                placeholder="Developers, Clients, Management"
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="persona-instructions"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Custom Instructions (optional)
              </label>
              <textarea
                id="persona-instructions"
                rows={2}
                maxLength={500}
                value={form.customInstructions}
                onChange={(e) => setForm({ ...form, customInstructions: e.target.value })}
                placeholder="Keep emails structured, concise, and action-oriented."
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3 py-2 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="md" disabled={isSaving} className="w-full">
              <Plus className="h-3.5 w-3.5" />
              {editingId ? 'Save Persona Changes' : 'Create Custom Persona'}
            </Button>
          </form>

          <div className="space-y-3 xl:col-span-7">
            {customPersonas.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#262D38]/50 bg-[#0B0E13]/40 p-8 text-center text-xs text-[#94A3B8]/80">
                No custom personas yet. Use the builder to create your first tailored writing
                persona.
              </div>
            ) : (
              customPersonas.map((persona) => {
                const isSelected = selectedPersonaId === persona.id;
                return (
                  <div
                    key={persona.id}
                    className={`rounded-2xl border p-4 ${
                      isSelected
                        ? 'border-[#3B82F6] bg-[#3B82F6]/15'
                        : 'border-[#262D38]/40 bg-[#262D38]/15'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-semibold text-[#F0F4F8]">
                          {persona.name}
                        </h4>
                        <p className="text-[11px] text-[#3B82F6]">
                          {persona.role} • {persona.writingStyle} • {persona.defaultTone}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleStartEdit(persona)}
                        >
                          <Edit2 className="h-3 w-3" />
                          Edit
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setPersonaToDelete(persona)}
                          className="hover:text-rose-300"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <Button
                          variant={isSelected ? 'light' : 'primary'}
                          size="sm"
                          onClick={() => handleUsePersona(persona)}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </Button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-[#94A3B8]/85">{persona.description}</p>
                  </div>
                );
              })
            )}
          </div>
        </TabsContent>

        {/* Tab 3: Request a Persona */}
        <TabsContent value="request" className="max-w-2xl">
          <form
            onSubmit={handleSubmitRequest}
            className="space-y-4 rounded-2xl border border-[#262D38]/40 bg-[#262D38]/15 p-6"
          >
            <div>
              <h3 className="font-display text-base font-semibold text-[#F0F4F8]">
                Request an Official SENT Persona
              </h3>
              <p className="mt-1 text-xs text-[#94A3B8]/80">
                Missing a role? Suggest a persona below. Requests are reviewed by the SENT team and
                are not added automatically.
              </p>
            </div>

            {submittedRequest && (
              <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-3 text-xs text-emerald-100">
                Request <strong>{submittedRequest.personaName}</strong> recorded with status{' '}
                <strong>{submittedRequest.status}</strong> (ID: {submittedRequest.id}).
              </div>
            )}

            <div className="space-y-1">
              <label
                htmlFor="req-persona-name"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Requested Persona Name *
              </label>
              <input
                id="req-persona-name"
                required
                minLength={2}
                maxLength={80}
                value={reqForm.personaName}
                onChange={(e) => setReqForm({ ...reqForm, personaName: e.target.value })}
                placeholder="e.g., Real Estate Consultant"
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3.5 py-2.5 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="req-persona-desc"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                What should this persona do? *
              </label>
              <textarea
                id="req-persona-desc"
                required
                minLength={10}
                maxLength={1000}
                rows={3}
                value={reqForm.description}
                onChange={(e) => setReqForm({ ...reqForm, description: e.target.value })}
                placeholder="Describe responsibilities, typical emails, and audience..."
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3.5 py-2.5 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="req-persona-reason"
                className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
              >
                Why would this persona be useful? (optional)
              </label>
              <input
                id="req-persona-reason"
                maxLength={500}
                value={reqForm.reason}
                onChange={(e) => setReqForm({ ...reqForm, reason: e.target.value })}
                placeholder="e.g., I regularly communicate with property owners and buyers."
                className="w-full rounded-xl border border-[#262D38] bg-[#0B0E13] px-3.5 py-2.5 text-xs text-[#F0F4F8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="md" disabled={isSubmittingReq}>
              <Send className="h-3.5 w-3.5" />
              {isSubmittingReq ? 'Submitting...' : 'Submit Persona Request'}
            </Button>
          </form>
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={Boolean(personaToDelete)}
        onOpenChange={(open) => !open && setPersonaToDelete(null)}
        title="Delete Custom Persona?"
        description={
          personaToDelete
            ? `Are you sure you want to delete "${personaToDelete.name}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={() => {
          if (personaToDelete) handleDeleteCustom(personaToDelete);
        }}
      />
    </div>
  );
}
