import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useGame } from '../../state/GameContext';
import { Modal } from '../Modal';
import { Icon } from '../icons';

export function SettingsModal() {
  const {
    modal,
    closeModal,
    state,
    saveNow,
    exportSaveCode,
    importSaveText,
    hardReset,
    updateSettings,
    updateHouseName,
    lastSavedLabel,
  } = useGame();

  const [draftName, setDraftName] = useState(state.houseName);
  useEffect(() => {
    if (modal === "settings") {
      setDraftName(state.houseName);
      setConfirmImport(false);
      setConfirmReset(false);
      setImportError("");
    }
  }, [modal]);
  const [nameSavedMsg, setNameSavedMsg] = useState(false);
  const [exportCode, setExportCode] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [importText, setImportText] = useState('');
  const [confirmImport, setConfirmImport] = useState(false);
  const [importError, setImportError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopy = async () => {
    const code = exportCode || exportSaveCode();
    setExportCode(code);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyStatus('Copied to clipboard!');
    } catch {
      setCopyStatus('Copy blocked by browser — select the text below and press Ctrl/Cmd+C.');
    }
    window.setTimeout(() => setCopyStatus(''), 4000);
  };

  const handleDownloadJson = () => {
    const json = JSON.stringify({ ...state, lastSavedAt: Date.now() }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `crownhold-save-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setImportText(text);
      setImportError('');
      setConfirmImport(false);
    } catch {
      setImportError('Could not read that file.');
    }
    e.target.value = '';
  };

  const runImport = () => {
    const res = importSaveText(importText);
    if (!res.ok) {
      setImportError(res.error || 'Import failed.');
      setConfirmImport(false);
    } else {
      setImportText('');
      setConfirmImport(false);
      setImportError('');
    }
  };

  return (
    <Modal
      open={modal === 'settings'}
      onClose={closeModal}
      title="Court Ledger — Save, Settings & Realm"
      subtitle="Everything stays in your browser. No accounts, servers, or external APIs."
      icon="save"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        {/* House name & theme */}
        <section className="panel-2 p-4">
          <h3 className="font-royal text-sm font-bold">Royal House & Appearance</h3>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="flex-1 text-xs font-semibold">
              House name (up to 28 characters)
              <input
                type="text"
                value={draftName}
                maxLength={28}
                onChange={(e) => setDraftName(e.target.value)}
                onBlur={() => updateHouseName(draftName)}
                className="mt-1 w-full px-3 py-2 text-sm"
                placeholder="House Vaelen"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                updateHouseName(draftName);
                setDraftName(draftName.trim().replace(/\s+/g, " ").slice(0, 28) || "House Vaelen");
                setNameSavedMsg(true);
                window.setTimeout(() => setNameSavedMsg(false), 1800);
              }}
              className="btn btn-secondary px-3 py-2 text-xs"
            >
              {nameSavedMsg ? 'Saved!' : 'Save Name'}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold">Theme</p>
              <div className="mt-1.5 flex gap-2">
                <button
                  type="button"
                  onClick={() => updateSettings({ theme: 'parchment' })}
                  aria-pressed={state.settings.theme === 'parchment'}
                  className={`btn flex-1 px-2.5 py-2 text-xs ${state.settings.theme === 'parchment' ? 'btn-gold' : 'btn-secondary'}`}
                >
                  <Icon name="sun" size={15} /> Parchment
                </button>
                <button
                  type="button"
                  onClick={() => updateSettings({ theme: 'midnight' })}
                  aria-pressed={state.settings.theme === 'midnight'}
                  className={`btn flex-1 px-2.5 py-2 text-xs ${state.settings.theme === 'midnight' ? 'btn-gold' : 'btn-secondary'}`}
                >
                  <Icon name="moon" size={15} /> Midnight
                </button>
              </div>
            </div>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-xs font-semibold" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <input
                type="checkbox"
                checked={state.settings.calmMotion}
                onChange={(e) => updateSettings({ calmMotion: e.target.checked })}
                className="accent-[#b9841d]"
              />
              Calm animations (reduce motion)
            </label>
          </div>
        </section>

        {/* Autosave */}
        <section className="panel-2 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={state.settings.autosave}
                onChange={(e) => updateSettings({ autosave: e.target.checked })}
                className="accent-[#b9841d]"
              />
              Autosave every 15 seconds (localStorage)
            </label>
            <div className="flex items-center gap-2">
              {lastSavedLabel && (
                <span className="text-[11px] text-muted-c">Last saved: {lastSavedLabel}</span>
              )}
              <button type="button" onClick={() => saveNow()} className="btn btn-gold px-3 py-1.5 text-xs">
                <Icon name="save" size={14} /> Save Now
              </button>
            </div>
          </div>
        </section>

        {/* Export */}
        <section className="panel-2 p-4">
          <h3 className="font-royal text-sm font-bold">Export Save (Backup or Move Devices)</h3>
          <p className="mt-1 text-xs text-muted-c">
            Copy a portable CH1. save code or download a plain JSON file to keep safe.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => { setExportCode(exportSaveCode()); }} className="btn btn-secondary px-3 py-2 text-xs">
              Show Code
            </button>
            <button type="button" onClick={handleCopy} className="btn btn-gold px-3 py-2 text-xs">
              <Icon name="copy" size={14} /> {exportCode ? 'Copy Code' : 'Generate & Copy Code'}
            </button>
            <button type="button" onClick={handleDownloadJson} className="btn btn-secondary px-3 py-2 text-xs">
              <Icon name="download" size={14} /> Download .json
            </button>
          </div>
          {exportCode && (
            <textarea
              readOnly
              rows={3}
              value={exportCode}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Exported save code"
              className="mt-2.5 w-full p-2 font-mono text-[10px]"
            />
          )}
          {copyStatus && <p className="mt-1.5 text-xs font-semibold text-gold-c">{copyStatus}</p>}
        </section>

        {/* Import */}
        <section className="panel-2 p-4">
          <h3 className="font-royal text-sm font-bold">Import Save</h3>
          <label className="mt-2 block text-xs text-muted-c" htmlFor="import-save-textarea">
            Paste a Crownhold save code (CH1.…) or exported JSON, or load a .json file:
          </label>
          <textarea
            id="import-save-textarea"
            rows={3}
            value={importText}
            onChange={(e) => {
              setImportText(e.target.value);
              setConfirmImport(false);
              setImportError('');
            }}
            placeholder="CH1.eyJ2ZXJzaW9uIjoxLi4u"
            className="mt-2 w-full p-2 font-mono text-[11px]"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.txt,application/json,text/plain"
                onChange={handleFile}
                className="text-[11px] text-muted-c file:mr-2 file:cursor-pointer file:rounded-lg file:border file:border-[var(--border-strong)] file:bg-[var(--surface)] file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-[var(--ink)]"
              />
            </div>
            {!confirmImport ? (
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={() => setConfirmImport(true)}
                className="btn btn-secondary px-3 py-1.5 text-xs"
              >
                <Icon name="upload" size={14} /> Import…
              </button>
            ) : null}
          </div>
          {confirmImport && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border p-2.5 text-xs" style={{ borderColor: 'var(--gold)', background: 'rgba(217,166,46,0.12)' }}>
              <span>Replace your current realm with this imported save?</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setConfirmImport(false)} className="btn btn-secondary px-2.5 py-1 text-xs">
                  Cancel
                </button>
                <button type="button" onClick={runImport} className="btn btn-gold px-3 py-1 text-xs">
                  Confirm Import
                </button>
              </div>
            </div>
          )}
          {importError && (
            <p role="alert" className="mt-2 rounded-lg p-2 text-xs font-semibold" style={{ background: 'var(--bad-bg)', color: 'var(--bad)' }}>
              {importError}
            </p>
          )}
        </section>

        {/* Hard reset */}
        <section className="rounded-2xl border p-4" style={{ borderColor: 'rgba(176,49,59,0.5)', background: 'var(--bad-bg)' }}>
          <h3 className="font-royal text-sm font-bold" style={{ color: 'var(--bad)' }}>Reset Realm (Hard Reset)</h3>
          <p className="mt-1 text-xs text-muted-c">
            Erases your local save and starts a brand-new village with nothing — including Crown Jewels and Commendations. Export a backup first if unsure!
          </p>
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="btn btn-danger mt-3 px-3.5 py-2 text-xs">
              <Icon name="trash" size={14} /> Reset Everything…
            </button>
          ) : (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--surface)] p-2.5 text-xs">
              <span className="font-semibold">Are you certain? This cannot be undone.</span>
              <button type="button" onClick={() => setConfirmReset(false)} className="btn btn-secondary ml-auto px-3 py-1.5 text-xs">
                Cancel
              </button>
              <button type="button" onClick={hardReset} className="btn btn-danger px-3 py-1.5 text-xs">
                Yes, Erase Everything
              </button>
            </div>
          )}
        </section>
      </div>
    </Modal>
  );
}
