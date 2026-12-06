import { useState } from 'react';
import toast from 'react-hot-toast';
import { WRITING_TONES } from '../../constants/emailOptions.js';
import { useEmailDelivery } from '../../hooks/useEmailDelivery.js';
import { useEmailGeneration } from '../../hooks/useEmailGeneration.js';
import { useEmailImprovement } from '../../hooks/useEmailImprovement.js';
import { SendEmailModal } from '../email-delivery/SendEmailModal.jsx';
import { EmailEditor } from '../email-editor/EmailEditor.jsx';
import { ComposePanel } from '../email-generation/ComposePanel.jsx';

export function DashboardPage({ health }) {
  const [activeTab, setActiveTab] = useState('generate');
  const [description, setDescription] = useState('');
  const [context, setContext] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [improvementMode, setImprovementMode] = useState('polish');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');

  const [generatedSubject, setGeneratedSubject] = useState('');
  const [generatedBody, setGeneratedBody] = useState('');
  const [editedSubject, setEditedSubject] = useState('');
  const [editedBody, setEditedBody] = useState('');
  const [lastAction, setLastAction] = useState(null);
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);

  const { isGenerating, generate } = useEmailGeneration();
  const { isImproving, improve, rewrite } = useEmailImprovement();
  const { isSending, send } = useEmailDelivery();

  const isBusy = isGenerating || isImproving;
  const hasGeneratedBaseline = Boolean(generatedSubject || generatedBody);
  const isEdited =
    hasGeneratedBaseline &&
    (editedSubject !== generatedSubject || editedBody !== generatedBody);

  const applyAiResult = (data, actionType) => {
    setGeneratedSubject(data.subject);
    setGeneratedBody(data.body);
    setEditedSubject(data.subject);
    setEditedBody(data.body);
    if (actionType) setLastAction(actionType);
  };

  const handleGenerate = async () => {
    try {
      const data = await generate({ description, tone, length, context });
      applyAiResult(data, 'generate');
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
        length,
      });
      applyAiResult(data, 'improve');
      toast.success('Email draft refined.');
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
            })
          : await improve({
              subject: editedSubject,
              body: editedBody,
              mode: action,
              tone,
            });
      applyAiResult(data);
      toast.success('Email updated.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleRegenerate = () => {
    if (lastAction === 'improve' && draftBody.trim().length >= 5) {
      handleImprove();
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
    (lastAction === 'improve' && draftBody.trim().length >= 5) ||
    description.trim().length >= 5;

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-50">
          AI Email Composition Studio
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Turn brief ideas or rough drafts into clear, polished emails ready to copy or send.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ComposePanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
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
            tone={tone}
            onToneChange={setTone}
            length={length}
            onLengthChange={setLength}
            isBusy={isBusy}
            onGenerate={handleGenerate}
            onImprove={handleImprove}
            onApplyExample={handleApplyExample}
          />
        </div>

        <div className="lg:col-span-7">
          <EmailEditor
            subject={editedSubject}
            body={editedBody}
            onSubjectChange={setEditedSubject}
            onBodyChange={setEditedBody}
            isBusy={isBusy}
            isEdited={isEdited}
            hasGeneratedBaseline={hasGeneratedBaseline}
            canRegenerate={canRegenerate}
            onRegenerate={handleRegenerate}
            onRevertToGenerated={handleRevertToGenerated}
            onQuickRefine={handleQuickRefine}
            onReset={handleResetEditor}
            onOpenSendModal={() => setIsSendModalOpen(true)}
            activeTone={activeToneLabel}
          />
        </div>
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
