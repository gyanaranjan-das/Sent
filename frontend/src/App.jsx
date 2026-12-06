import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar.jsx';
import { TooltipProvider } from './components/ui/tooltip.jsx';
import { ComposePanel } from './components/workspace/ComposePanel.jsx';
import { EmailEditor } from './components/workspace/EmailEditor.jsx';
import { SendEmailModal } from './components/workspace/SendEmailModal.jsx';
import { WRITING_TONES } from './constants/emailOptions.js';
import { useEmailDelivery } from './hooks/useEmailDelivery.js';
import { useEmailGeneration } from './hooks/useEmailGeneration.js';
import { useEmailImprovement } from './hooks/useEmailImprovement.js';
import { AboutPage } from './pages/AboutPage.jsx';
import { healthService } from './services/healthService.js';

function Workspace() {
  const [health, setHealth] = useState(null);

  // Input state
  const [activeTab, setActiveTab] = useState('generate');
  const [description, setDescription] = useState('');
  const [context, setContext] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [improvementMode, setImprovementMode] = useState('polish');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');

  // Separated AI-generated baseline vs user-edited state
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

  useEffect(() => {
    let mounted = true;
    healthService
      .checkHealth()
      .then((res) => {
        if (mounted) setHealth(res.data);
      })
      .catch(() => {
        if (mounted) setHealth(null);
      });
    return () => {
      mounted = false;
    };
  }, []);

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
    <>
      <Navbar health={health} />

      <Routes>
        <Route
          path="/"
          element={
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
          }
        />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TooltipProvider delayDuration={250}>
        <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(124,58,237,0.16),transparent)]"
          />
          <Workspace />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#18181b',
                color: '#f4f4f5',
                border: '1px solid #27272a',
                fontSize: '13px',
              },
            }}
          />
        </div>
      </TooltipProvider>
    </BrowserRouter>
  );
}
