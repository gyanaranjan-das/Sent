import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { WorkspaceSidebar } from '../../components/layout/WorkspaceSidebar.jsx';
import { WRITING_TONES } from '../../constants/emailOptions.js';
import { useEmailDelivery } from '../../hooks/useEmailDelivery.js';
import { useEmailGeneration } from '../../hooks/useEmailGeneration.js';
import { useEmailImprovement } from '../../hooks/useEmailImprovement.js';
import { useEmailRewrite } from '../../hooks/useEmailRewrite.js';
import { usePersonas } from '../../hooks/usePersonas.js';
import { NotFoundPage } from '../../pages/NotFoundPage.jsx';
import { SendEmailModal } from '../email-delivery/SendEmailModal.jsx';
import { EmailEditor } from '../email-editor/EmailEditor.jsx';
import { ComposePanel } from '../email-generation/ComposePanel.jsx';
import { PersonasPage } from '../personas/PersonasPage.jsx';

const VALID_MODES = ['write', 'improve', 'rewrite', 'personas'];

export function DashboardPage({ health }) {
  const { mode } = useParams();
  const navigate = useNavigate();
  const activeMode = mode || 'write';

  const [description, setDescription] = useState('');
  const [context, setContext] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [improvementMode, setImprovementMode] = useState('polish');
  const [improvementInstructions, setImprovementInstructions] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');

  const [generatedSubject, setGeneratedSubject] = useState('');
  const [generatedBody, setGeneratedBody] = useState('');
  const [editedSubject, setEditedSubject] = useState('');
  const [editedBody, setEditedBody] = useState('');
  const [lastAction, setLastAction] = useState(null);
  const [sessionActivity, setSessionActivity] = useState([]);
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);

  const { isGenerating, generate } = useEmailGeneration();
  const { isImproving, improve } = useEmailImprovement();
  const { isRewriting, rewrite } = useEmailRewrite();
  const { isSending, send } = useEmailDelivery();
  const {
    officialPersonas,
    customPersonas,
    selectedPersonaId,
    selectedPersona,
    setSelectedPersonaId,
    createCustomPersona,
    updateCustomPersona,
    deleteCustomPersona,
    submitPersonaRequest,
    getAiPersonaPayload,
  } = usePersonas();

  if (mode && !VALID_MODES.includes(mode)) {
    return <NotFoundPage />;
  }

  const handleModeChange = (nextMode) => {
    navigate(`/app/${nextMode}`);
  };

  const handleTransferToMode = (targetMode) => {
    if (editedSubject.trim() || editedBody.trim()) {
      setDraftSubject(editedSubject);
      setDraftBody(editedBody);
    }
    navigate(`/app/${targetMode}`);
    toast.success(
      targetMode === 'improve'
        ? 'Draft loaded into Improve Email.'
        : 'Draft loaded into Rewrite Email.'
    );
  };

  const isBusy = isGenerating || isImproving || isRewriting;
  const hasGeneratedBaseline = Boolean(generatedSubject || generatedBody);
  const isEdited =
    hasGeneratedBaseline &&
    (editedSubject !== generatedSubject || editedBody !== generatedBody);

  const recordSessionEvent = (actionLabel, subjectText) => {
    setSessionActivity((prev) => [
      { id: Date.now(), action: actionLabel, subject: subjectText, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 3),
    ]);
  };

  const applyAiResult = (data, actionType, label) => {
    setGeneratedSubject(data.subject);
    setGeneratedBody(data.body);
    setEditedSubject(data.subject);
    setEditedBody(data.body);
    if (actionType) setLastAction(actionType);
    if (label) recordSessionEvent(label, data.subject);
  };

  const handleGenerate = async () => {
    try {
      const data = await generate({
        description,
        tone,
        length,
        context,
        ...getAiPersonaPayload(),
      });
      applyAiResult(data, 'write', 'Generated');
      toast.success('Email draft generated.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleImprove = async () => {
    try {
      const data = await improve({
        subject: draftSubject,
        body: draftBody,
        mode: improvementMode,
        tone,
        instructions: improvementInstructions,
        ...getAiPersonaPayload(),
      });
      applyAiResult(data, 'improve', 'Improved');
      toast.success('Email draft improved.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleRewrite = async () => {
    try {
      const data = await rewrite({
        subject: draftSubject,
        body: draftBody,
        tone,
        length,
        ...getAiPersonaPayload(),
      });
      applyAiResult(data, 'rewrite', 'Rewritten');
      toast.success('Email rewritten.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleQuickRefine = async (action) => {
    if (!editedBody.trim()) return;
    try {
      const data =
        action === 'rewrite'
          ? await rewrite({
              subject: editedSubject,
              body: editedBody,
              tone,
              length,
              ...getAiPersonaPayload(),
            })
          : await improve({
              subject: editedSubject,
              body: editedBody,
              mode: action,
              tone,
              ...getAiPersonaPayload(),
            });
      applyAiResult(data, null, action === 'rewrite' ? 'Rewritten' : 'Refined');
      toast.success('Email updated.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleRegenerate = () => {
    if (lastAction === 'improve' && draftBody.trim().length >= 5) {
      handleImprove();
    } else if (lastAction === 'rewrite' && draftBody.trim().length >= 5) {
      handleRewrite();
    } else if (description.trim().length >= 5) {
      handleGenerate();
    }
  };

  const handleRevertToGenerated = () => {
    setEditedSubject(generatedSubject);
    setEditedBody(generatedBody);
    toast('Restored original AI draft.');
  };

  const handleResetEditor = () => {
    setGeneratedSubject('');
    setGeneratedBody('');
    setEditedSubject('');
    setEditedBody('');
    toast('Editor cleared.');
  };

  const handleApplyExample = (example) => {
    setDescription(example.instructions);
    setTone(example.tone);
    setLength(example.length);
  };

  const activeToneLabel =
    WRITING_TONES.find((t) => t.id === tone)?.label || 'Professional';

  const canRegenerate =
    ((lastAction === 'improve' || lastAction === 'rewrite') && draftBody.trim().length >= 5) ||
    description.trim().length >= 5;

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F0F4F8]">
            AI Email Composition Studio
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]/85">
            Turn brief ideas or rough drafts into clear, polished emails ready to copy or send.
          </p>
        </div>

        {sessionActivity.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#94A3B8]/80">
            <span className="font-semibold uppercase tracking-wider">Session:</span>
            {sessionActivity.slice(0, 2).map((item) => (
              <span
                key={item.id}
                className="rounded-full border border-[#262D38]/50 bg-[#0B0E13] px-2.5 py-1 text-[#F0F4F8]"
              >
                {item.action} • {item.time}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <WorkspaceSidebar activeMode={activeMode} onModeChange={handleModeChange} />

        {activeMode === 'personas' ? (
          <div key="personas" className="animate-fade-in flex-1">
            <PersonasPage
              officialPersonas={officialPersonas}
              customPersonas={customPersonas}
              selectedPersonaId={selectedPersonaId}
              onSelectPersona={setSelectedPersonaId}
              onCreateCustom={createCustomPersona}
              onUpdateCustom={updateCustomPersona}
              onDeleteCustom={deleteCustomPersona}
              onSubmitRequest={submitPersonaRequest}
            />
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 gap-6 xl:grid-cols-12">
            <div key={activeMode} className="animate-fade-in xl:col-span-5">
              <ComposePanel
                activeMode={activeMode}
                officialPersonas={officialPersonas}
                customPersonas={customPersonas}
                selectedPersonaId={selectedPersonaId}
                selectedPersona={selectedPersona}
                onSelectPersona={setSelectedPersonaId}
                description={description}
              onDescriptionChange={setDescription}
              context={context}
              onContextChange={setContext}
              draftSubject={draftSubject}
              onDraftSubjectChange={setDraftSubject}
              draftBody={draftBody}
              onDraftBodyChange={setDraftBody}
              improvementMode={improvementMode}
              onImprovementModeChange={setImprovementMode}
              improvementInstructions={improvementInstructions}
              onImprovementInstructionsChange={setImprovementInstructions}
              tone={tone}
              onToneChange={setTone}
              length={length}
              onLengthChange={setLength}
              isBusy={isBusy}
              onGenerate={handleGenerate}
              onImprove={handleImprove}
              onRewrite={handleRewrite}
              onApplyExample={handleApplyExample}
            />
          </div>

          <div className="xl:col-span-7">
            <EmailEditor
              subject={editedSubject}
              body={editedBody}
              originalDraft={
                activeMode === 'improve' || activeMode === 'rewrite'
                  ? { subject: draftSubject, body: draftBody }
                  : null
              }
              onSubjectChange={setEditedSubject}
              onBodyChange={setEditedBody}
              isBusy={isBusy}
              isEdited={isEdited}
              hasGeneratedBaseline={hasGeneratedBaseline}
              canRegenerate={canRegenerate}
              onRegenerate={handleRegenerate}
              onRevertToGenerated={handleRevertToGenerated}
              onQuickRefine={handleQuickRefine}
              onTransferToImprove={() => handleTransferToMode('improve')}
              onTransferToRewrite={() => handleTransferToMode('rewrite')}
              onReset={handleResetEditor}
              onOpenSendModal={() => setIsSendModalOpen(true)}
              activeTone={activeToneLabel}
            />
          </div>
        </div>
        )}
      </div>

      <SendEmailModal
        isOpen={isSendModalOpen}
        onClose={() => setIsSendModalOpen(false)}
        subject={editedSubject}
        body={editedBody}
        isDeliveryConfigured={Boolean(health?.capabilities?.emailDeliveryConfigured)}
        isSending={isSending}
        onSend={send}
      />
    </main>
  );
}
