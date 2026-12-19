import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react';
import { ArrowLeft, FileText, Info, Loader2, Upload, X } from 'lucide-react';
import { CONTACT } from '../data/content';
import { readPendingAuth, savePendingAuth, type PendingAuth } from '../pendingAuth';
import { useHideScrollbar } from '../hooks/useHideScrollbar';
import { AuthWelcome } from '../components/AuthWelcome';
import { Logo } from '../components/Logo';

type FieldErrors = {
  block?: string;
  lot?: string;
};

type UploadItem = {
  id: string;
  name: string;
  size: number;
};

const BLOCK_LOT_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 -]{0,11}$/;
const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const EXPLANATION_LIMIT = 500;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isAllowedFile(file: File): boolean {
  if (['application/pdf', 'image/png', 'image/jpeg'].includes(file.type)) return true;
  return /\.(pdf|png|jpe?g)$/i.test(file.name);
}

export function RegisterDetailsPage() {
  useHideScrollbar();
  const [pending] = useState<PendingAuth | null>(() => readPendingAuth());
  const [block, setBlock] = useState(pending?.block ?? '');
  const [lot, setLot] = useState(pending?.lot ?? '');
  const [explanation, setExplanation] = useState('');
  const [files, setFiles] = useState<UploadItem[]>([]);
  const [uploadNote, setUploadNote] = useState<{ tone: 'info' | 'error'; text: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  };

  const addFiles = (incoming: File[]) => {
    if (incoming.length === 0) return;

    const accepted: UploadItem[] = [];
    const problems: string[] = [];

    for (const file of incoming) {
      if (!isAllowedFile(file)) {
        problems.push(`${file.name} is not a PDF, PNG, or JPG.`);
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        problems.push(`${file.name} is larger than 10 MB.`);
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: file.size,
      });
    }

    const room = Math.max(0, MAX_FILES - files.length);
    const toAdd = accepted.slice(0, room);
    const skippedForLimit = accepted.length - toAdd.length;

    if (problems.length > 0) {
      if (toAdd.length > 0) setFiles((previous) => [...previous, ...toAdd]);
      setUploadNote({ tone: 'error', text: problems[0] });
      return;
    }
    if (skippedForLimit > 0) {
      if (toAdd.length > 0) setFiles((previous) => [...previous, ...toAdd]);
      setUploadNote({ tone: 'error', text: `You can attach up to ${MAX_FILES} files.` });
      return;
    }

    setFiles((previous) => [...previous, ...toAdd]);
    const total = files.length + toAdd.length;
    setUploadNote({
      tone: 'info',
      text: `${total} ${total === 1 ? 'file' : 'files'} ready to upload.`,
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(event.target.files ?? []));
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!dragging) setDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    addFiles(Array.from(event.dataTransfer?.files ?? []));
  };

  const removeFile = (id: string) => {
    const next = files.filter((item) => item.id !== id);
    setFiles(next);
    setUploadNote(
      next.length > 0
        ? { tone: 'info', text: `${next.length} ${next.length === 1 ? 'file' : 'files'} ready to upload.` }
        : null,
    );
  };

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedBlock = block.trim();
    const trimmedLot = lot.trim();

    if (!trimmedBlock) {
      nextErrors.block = 'Enter your block number.';
    } else if (!BLOCK_LOT_PATTERN.test(trimmedBlock)) {
      nextErrors.block = 'Use letters and numbers only, like 2 or Block 2.';
    }

    if (!trimmedLot) {
      nextErrors.lot = 'Enter your lot number.';
    } else if (!BLOCK_LOT_PATTERN.test(trimmedLot)) {
      nextErrors.lot = 'Use letters and numbers only, like 3 or Lot 3.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!pending || submitting || !validate()) return;

    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      savePendingAuth({
        ...pending,
        block: block.trim(),
        lot: lot.trim(),
      });
      window.location.hash = '#/verify';
    }, 600);
  };

  // Guard: step 2 only makes sense after step 1 captured the account details.
  if (!pending || pending.mode !== 'register') {
    return (
      <main className="login-page">
        <div className="login-page__stage">
          <section className="login-card" aria-labelledby="details-empty-title">
            <div className="login-card__brand-row">
              <a href="#/" className="login-card__brand" aria-label="HomeFlow — back to homepage">
                <Logo size={44} wordmarkSize={28} />
              </a>
            </div>
            <div className="login-card__back">
              <a href="#/" className="login-back">
                <ArrowLeft aria-hidden="true" />
                Back to homepage
              </a>
            </div>
            <div className="login-lead">
              <h1 id="details-empty-title" className="login-title">
                Start with your account details.
              </h1>
              <p className="login-subtitle">
                Fill in the first step of registration and we will bring you back here.
              </p>
            </div>
            <a href="#/register" className="login-submit auth-action">
              Go to registration
            </a>
            <div className="login-card__rule" aria-hidden="true" />
            <div className="login-card__footer">
              <a href="#/login" className="login-footer-link">
                Already have an account? Sign in →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </section>
          <AuthWelcome titleId="details-empty-welcome-title" />
        </div>
      </main>
    );
  }

  const feedbackText =
    uploadNote?.text ??
    (files.length > 0
      ? `${files.length} ${files.length === 1 ? 'file' : 'files'} ready to upload.`
      : 'No files added yet. Attach proof of residency if you have it.');

  return (
    <main className="login-page">
      <div className="login-page__stage">
        <section className="login-card login-card--details" aria-labelledby="details-title">
          <div className="login-card__brand-row">
            <a href="#/" className="login-card__brand" aria-label="HomeFlow — back to homepage">
              <Logo size={44} wordmarkSize={28} />
            </a>
          </div>

          <div className="login-card__back">
            <a href="#/register" className="login-back">
              <ArrowLeft aria-hidden="true" />
              Back to account details
            </a>
          </div>

          <form className="login-form login-form--details" onSubmit={handleSubmit} noValidate>
            <div className="login-lead">
              <h1 id="details-title" className="login-title">
                Additional information.
              </h1>
              <p className="login-subtitle">
                Step 2 of 2 — help the SDHAI office match you to your home.
              </p>
            </div>

            <div className="login-field">
              <span id="admin-note-label" className="login-field__label">
                Administrator Note
              </span>
              <div
                className="login-input details-note"
                role="note"
                aria-labelledby="admin-note-label"
              >
                <span className="details-note__text">
                  Please confirm your block and lot against association records.
                </span>
              </div>
            </div>

            <div className="auth-row">
              <div className="login-field">
                <label htmlFor="details-block" className="login-field__label">
                  Block
                </label>
                <div className={`login-input ${errors.block ? 'has-error' : ''}`.trim()}>
                  <input
                    id="details-block"
                    name="block"
                    type="text"
                    autoComplete="off"
                    placeholder="Block 2"
                    value={block}
                    onChange={(event) => {
                      setBlock(event.target.value);
                      clearError('block');
                    }}
                    aria-invalid={Boolean(errors.block)}
                    aria-describedby={errors.block ? 'details-block-error' : undefined}
                  />
                </div>
                {errors.block && (
                  <p id="details-block-error" className="login-field__error" role="alert">
                    {errors.block}
                  </p>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="details-lot" className="login-field__label">
                  Lot
                </label>
                <div className={`login-input ${errors.lot ? 'has-error' : ''}`.trim()}>
                  <input
                    id="details-lot"
                    name="lot"
                    type="text"
                    autoComplete="off"
                    placeholder="Lot 3"
                    value={lot}
                    onChange={(event) => {
                      setLot(event.target.value);
                      clearError('lot');
                    }}
                    aria-invalid={Boolean(errors.lot)}
                    aria-describedby={errors.lot ? 'details-lot-error' : undefined}
                  />
                </div>
                {errors.lot && (
                  <p id="details-lot-error" className="login-field__error" role="alert">
                    {errors.lot}
                  </p>
                )}
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="details-explanation" className="login-field__label">
                Explanation
              </label>
              <div className="login-input details-textarea">
                <textarea
                  id="details-explanation"
                  name="explanation"
                  rows={3}
                  maxLength={EXPLANATION_LIMIT}
                  placeholder="Tell us what happened"
                  value={explanation}
                  onChange={(event) => setExplanation(event.target.value)}
                  aria-describedby="details-explanation-count"
                />
                <span id="details-explanation-count" className="details-textarea__count">
                  {explanation.length}/{EXPLANATION_LIMIT}
                </span>
              </div>
            </div>

            <div className="details-upload">
              <div className="details-upload__head">
                <span className="details-upload__title">Supporting documents</span>
                <span className="details-upload__meta">Optional</span>
              </div>

              <div
                className={`details-dropzone ${dragging ? 'is-dragover' : ''}`.trim()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Drop or upload your files here. PDF, PNG or JPG, maximum 10 MB each."
              >
                <span className="details-dropzone__badge" aria-hidden="true">
                  <Upload />
                </span>
                <p className="details-dropzone__title">Drop or Upload your files here</p>
                <p className="details-dropzone__hint">PDF, PNG or JPG. Maximum file size: 10 MB.</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="details-dropzone__input"
                  accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                  multiple
                  tabIndex={-1}
                  onChange={handleFileChange}
                  onClick={(event) => event.stopPropagation()}
                />
              </div>

              {files.length > 0 && (
                <ul className="details-files" aria-label="Files ready to upload">
                  {files.map((file) => (
                    <li key={file.id} className="details-files__item">
                      <FileText aria-hidden="true" />
                      <span className="details-files__name">{file.name}</span>
                      <span className="details-files__size">{formatBytes(file.size)}</span>
                      <button
                        type="button"
                        className="details-files__remove"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => removeFile(file.id)}
                      >
                        <X aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <p
                className={`details-upload__feedback ${uploadNote?.tone === 'error' ? 'is-error' : ''}`.trim()}
                role={uploadNote?.tone === 'error' ? 'alert' : 'status'}
              >
                {uploadNote?.tone === 'error' && <Info aria-hidden="true" />}
                {feedbackText}
              </p>
            </div>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="spin" aria-hidden="true" />
                  Saving details…
                </>
              ) : (
                'Next'
              )}
            </button>

            <div className="login-card__rule" aria-hidden="true" />

            <div className="login-card__footer">
              <a href="#/login" className="login-footer-link">
                Already have an account? Sign in →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </form>
        </section>

        <AuthWelcome titleId="details-welcome-title" />
      </div>
    </main>
  );
}
