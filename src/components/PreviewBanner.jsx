import React, { useEffect, useState } from 'react';
import { Eye, X } from 'lucide-react';
import {
  clearPreviewSession,
  getLastPreviewError,
  isPreviewModeActive
} from '../cms/sanityPreview';

export default function PreviewBanner() {
  const [active, setActive] = useState(() => isPreviewModeActive());
  const [notice, setNotice] = useState(() => getLastPreviewError());

  useEffect(() => {
    const sync = () => {
      setActive(isPreviewModeActive());
      setNotice(getLastPreviewError());
    };
    window.addEventListener('mb-preview-changed', sync);
    return () => window.removeEventListener('mb-preview-changed', sync);
  }, []);

  if (!active && !notice) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        zIndex: 9500,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 14px',
        borderRadius: '10px',
        backgroundColor: active ? '#0f172a' : '#7f1d1d',
        color: '#ffffff',
        border: active ? '1px solid #38bdf8' : '1px solid #fca5a5',
        boxShadow: '0 12px 28px rgba(2, 6, 23, 0.35)',
        fontSize: '0.8125rem',
        maxWidth: 'calc(100vw - 32px)'
      }}
    >
      <Eye size={16} color={active ? '#38bdf8' : '#fecaca'} style={{ flexShrink: 0 }} />
      <span style={{ fontWeight: 600 }}>
        {active
          ? 'Draft Preview Mode Active — Viewing unpublished Sanity changes'
          : notice}
      </span>
      <button
        type="button"
        onClick={() => clearPreviewSession({ notify: true })}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          backgroundColor: 'rgba(255,255,255,0.14)',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          padding: '5px 10px',
          fontSize: '0.75rem',
          fontWeight: 700,
          cursor: 'pointer',
          flexShrink: 0
        }}
      >
        <X size={13} />
        <span>{active ? 'Exit Preview' : 'Dismiss'}</span>
      </button>
    </div>
  );
}
