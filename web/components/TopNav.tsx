'use client';

import type { Trace } from '@/types/trace';
import Link from 'next/link';
import { useStore } from '@/store';
import Icon from '@/components/Icon';
import ThemeToggle from '@/components/ThemeToggle';
import Logo from '@/components/Logo';
import { groupOf } from '@/lib/sections';

interface Props {
  trace: Trace;
}

export default function TopNav({ trace }: Props) {
  const audience = useStore((s) => s.audience);
  const setAudience = useStore((s) => s.setAudience);
  const openPopover = useStore((s) => s.openPopover);
  const fontSize = useStore((s) => s.fontSize);
  const increaseFontSize = useStore((s) => s.increaseFontSize);
  const decreaseFontSize = useStore((s) => s.decreaseFontSize);

  const { category, hook, title, reference } = trace.meta;

  // Top-level group: Walk in the Park, By hook or In the Wild
  const group = groupOf(category);

  // Walk in the Park is one ordered path, so its titles keep the hook name and there is no hook level.
  // The other groups show the hook as its own level, so the title drops the "hook — " prefix.
  const showHook = !group.ordered;
  const exampleLabel = showHook ? title.replace(/^[^—]+—\s*/, '') : title;

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 'var(--nav-height)',
        padding: '0 16px',
        background: 'var(--bg-surface)',
        borderBottom: 'var(--panel-border)',
        gap: '8px',
        userSelect: 'none',
        position: 'relative',
        zIndex: 100,
      }}
    >
      <div className="stripe" aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
        <i />
        <i />
        <i />
        <i />
      </div>

      {/* Wordmark links home; the breadcrumb below lists all examples */}
      <Link href="/" aria-label="HookViz home" style={{ color: 'var(--text-primary)', textDecoration: 'none', padding: '2px 4px' }}>
        <Logo size={26} />
      </Link>
      <Separator />
      <button
        className="breadcrumb-btn"
        onClick={() => openPopover('root')}
        style={breadcrumbStyle}
        title="Browse everything"
      >
        Browse
      </button>

      <Separator />

      {/* Group */}
      <button
        className="breadcrumb-btn"
        onClick={() => openPopover('category')}
        style={breadcrumbStyle}
        title={`Everything in ${group.label}`}
      >
        {group.label}
      </button>
      <Separator />

      {/* Hook (not in Walk in the Park) */}
      {showHook && (
        <>
          <button
            className="breadcrumb-btn"
            onClick={() => openPopover('hook')}
            style={breadcrumbStyle}
            title={`${hook} examples in ${group.label}`}
          >
            {hook}
          </button>
          <Separator />
        </>
      )}

      {/* Current example */}
      <button
        className="breadcrumb-btn"
        onClick={() => openPopover('example')}
        style={{ ...breadcrumbStyle, color: 'var(--text-primary)' }}
        title={showHook ? `Other ${hook} examples in ${group.label}` : `Other steps in ${group.label}`}
      >
        {exampleLabel}
      </button>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Where a real-world example comes from */}
      {reference && (
        <a
          className="breadcrumb-btn"
          href={reference.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...breadcrumbStyle, textDecoration: 'none' }}
          title={reference.label}
        >
          Source ↗
        </a>
      )}

      {/* Guided / Expert toggle */}
      <button
        onClick={() => setAudience(audience === 'guided' ? 'expert' : 'guided')}
        title={audience === 'guided' ? 'Switch to Expert mode' : 'Switch to Guided mode'}
        style={{
          background: 'none',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          color: audience === 'guided' ? 'var(--text-primary)' : 'var(--text-secondary)',
          cursor: 'pointer',
          fontFamily: 'var(--sans)',
          fontSize: '13px',
          padding: '4px 10px',
          lineHeight: 1.5,
          transition: 'color 150ms var(--ease), border-color 150ms var(--ease)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Icon name={audience === 'guided' ? 'guided' : 'expert'} size={14} />{audience === 'guided' ? 'Guided' : 'Expert'}</span>
      </button>

      {/* Font size controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        <button
          onClick={decreaseFontSize}
          disabled={fontSize <= 10}
          title="Decrease font size"
          style={{ ...zoomBtnStyle, opacity: fontSize <= 10 ? 0.3 : 1 }}
        >
          −
        </button>
        <span style={{ color: 'var(--text-muted)', fontSize: '11px', minWidth: '24px', textAlign: 'center' }}>
          {fontSize}
        </span>
        <button
          onClick={increaseFontSize}
          disabled={fontSize >= 20}
          title="Increase font size"
          style={{ ...zoomBtnStyle, opacity: fontSize >= 20 ? 0.3 : 1 }}
        >
          +
        </button>
      </div>

      <Link href="/guide" style={{ color: 'var(--text-secondary)', fontSize: 13, textDecoration: 'none', padding: '4px 8px' }}>
        Guide
      </Link>
      <ThemeToggle />
    </nav>
  );
}

function Separator() {
  return (
    <span style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1 }}>
      /
    </span>
  );
}

const zoomBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  fontFamily: 'var(--sans)',
  fontSize: '11px',
  padding: '2px 5px',
  borderRadius: '3px',
  lineHeight: 1.5,
};

const breadcrumbStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
  fontFamily: 'var(--sans)',
  fontSize: '13px',
  padding: '2px 4px',
  borderRadius: '3px',
  lineHeight: 1.5,
};
