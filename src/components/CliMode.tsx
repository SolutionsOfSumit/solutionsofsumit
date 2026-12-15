import React, { useEffect, useRef, useState } from 'react';
import { ASCII_PORTRAITS, type AsciiPose } from '../data/asciiPortrait';
import {
  CERTIFICATES,
  CODE_QUOTES,
  EXPERIENCE,
  GIT_TELEMETRY,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  SYNCED_AT,
} from '../data/portfolioData';
import { CornerDownLeft, Maximize2, Minimize2, Terminal, X } from 'lucide-react';

interface CliModeProps {
  onExit: () => void;
  initialTab?: string;
}

interface CliEntry {
  id: number;
  command: string;
  lines: string[];
  accent?: 'default' | 'gold' | 'emerald' | 'error';
}

const TAB_HINTS: Array<{
  tab: string;
  command: string;
  hint: string;
}> = [
  { tab: 'Projects', command: 'projects', hint: 'projects | preview <name>' },
  { tab: 'Experience', command: 'experience', hint: 'experience' },
  { tab: 'Certificates', command: 'certificates', hint: 'certificates | cert <name>' },
  { tab: 'Services', command: 'services', hint: 'services' },
  { tab: 'Skills', command: 'skills', hint: 'skills' },
  { tab: 'Quotes', command: 'quotes', hint: 'quotes' },
  { tab: 'Git Sync', command: 'git-check', hint: 'git-check' },
  { tab: 'About', command: 'about', hint: 'about | whoami | contact' },
  { tab: 'ASCII Pose', command: 'pose hoodie', hint: 'pose studio | hoodie | standing' },
  { tab: 'Exit CLI', command: 'gui', hint: 'gui | clear | help' },
];

const COMMAND_NAMES = [
  'help',
  'whoami',
  'about',
  'services',
  'experience',
  'projects',
  'certificates',
  'skills',
  'quotes',
  'contact',
  'git-check',
  'pose studio',
  'pose hoodie',
  'pose standing',
  'clear',
  'gui',
];

export const CliMode: React.FC<CliModeProps> = ({ onExit, initialTab }) => {
  const [pose, setPose] = useState<AsciiPose>('studio');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  const [entries, setEntries] = useState<CliEntry[]>([
    {
      id: 1,
      command: 'whoami --init',
      accent: 'gold',
      lines: [
        `SUMIT UPADHYAY // ${PROFILE.title}`,
        `Location: ${PROFILE.location} | Education: ${PROFILE.education.university} (${PROFILE.education.cgpa})`,
        `Git Folder Sync: ${GIT_TELEMETRY.totalDynamicProjects} dynamic project(s), ${GIT_TELEMETRY.totalDynamicCertificates} dynamic certificate(s)`,
        'Type "help" or click any command hint chip above to inspect tabs.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onExit]);

  const appendEntry = (command: string, lines: string[], accent: CliEntry['accent'] = 'default') => {
    setEntries((prev) => [...prev, { id: nextIdRef.current++, command, lines, accent }]);
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput('');

    const [base, ...args] = trimmed.toLowerCase().split(/\s+/);
    const argStr = args.join(' ');

    if (base === 'clear' || base === 'cls') {
      setEntries([]);
      return;
    }

    if (base === 'gui' || base === 'exit' || base === 'quit') {
      onExit();
      return;
    }

    if (base === 'help') {
      appendEntry(
        trimmed,
        [
          'AVAILABLE COMMANDS BY TAB:',
          '  projects             List all projects (from content.md, resume & ./projects/<name>)',
          '  preview <keyword>    Inspect detailed preview & highlights of a project',
          '  experience           Show professional work history & client deliveries',
          '  certificates         List IBM, NPTEL & ./certificates/<name> credentials',
          '  cert <keyword>       Inspect detailed certificate credential view',
          '  services             List offered services (Web, AI, MLOps, Full Stack)',
          '  skills               Display technical skill matrix',
          '  quotes               Print code-formatted quotes (Dev, Coding, Cybersecurity)',
          '  about | whoami       Show summary & education at Woxsen University',
          '  contact              Show GitHub, LinkedIn, Email & Phone',
          '  git-check            Inspect Git folder detection status for ./projects & ./certificates',
          '  pose <type>          Switch ASCII subject pose: studio | hoodie | standing',
          '  clear | gui          Clear terminal or return to Style 1 GUI mode',
        ],
        'gold'
      );
      return;
    }

    if (base === 'whoami' || base === 'about') {
      appendEntry(trimmed, [
        `Name      : ${PROFILE.name} (@${PROFILE.handle})`,
        `Role      : ${PROFILE.title}`,
        `Location  : ${PROFILE.location}`,
        `Education : ${PROFILE.education.degree}, ${PROFILE.education.university} (CGPA ${PROFILE.education.cgpa}, ${PROFILE.education.expected})`,
        '',
        PROFILE.summary,
      ]);
      return;
    }

    if (base === 'services') {
      appendEntry(
        trimmed,
        SERVICES.flatMap((s) => [
          `[${s.number}] ${s.title.toUpperCase()}`,
          `     ${s.description}`,
          `     Stack: ${s.stack.join(' · ')}`,
        ]),
        'gold'
      );
      return;
    }

    if (base === 'experience' || base === 'exp') {
      appendEntry(
        trimmed,
        EXPERIENCE.flatMap((exp) => [
          `● ${exp.role} — ${exp.company} (${exp.location})`,
          `  [${exp.period}]`,
          ...exp.bullets.map((b) => `    - ${b}`),
          `  Stack: ${exp.stack.join(', ')}`,
          '',
        ])
      );
      return;
    }

    if (base === 'projects' || base === 'ls') {
      appendEntry(
        trimmed,
        [
          `PROJECTS (${PROJECTS.length} total — hint: type "preview ai" or "preview handwriting"):`,
          ...PROJECTS.map(
            (p, i) =>
              `  0${i + 1}. ${p.title} [${p.tags.join(', ')}] (${p.source === 'git-folder' ? 'GIT FOLDER' : p.folderPath})`
          ),
        ],
        'emerald'
      );
      return;
    }

    if (base === 'preview' || base === 'open') {
      const match = PROJECTS.find(
        (p) => p.title.toLowerCase().includes(argStr) || p.id.toLowerCase().includes(argStr)
      );
      if (!match || !argStr) {
        appendEntry(
          trimmed,
          [`Specify a project keyword, e.g. "preview ai", "preview handwriting", "preview thinknotes", "preview deepseek".`],
          'error'
        );
        return;
      }
      appendEntry(
        trimmed,
        [
          `╔══ PROJECT PREVIEW: ${match.title.toUpperCase()} ══╗`,
          `  Folder : ${match.folderPath} (${match.source})`,
          `  Tags   : ${match.tags.join(' | ')}`,
          `  Repo   : ${match.link || 'N/A'}`,
          `  Desc   : ${match.description}`,
          '  Highlights:',
          ...match.highlights.map((h) => `    * ${h}`),
        ],
        'emerald'
      );
      return;
    }

    if (base === 'certificates' || base === 'certs') {
      appendEntry(
        trimmed,
        [
          `CERTIFICATES (${CERTIFICATES.length} total — hint: type "cert ibm" or "cert nptel"):`,
          ...CERTIFICATES.map(
            (c, i) => `  0${i + 1}. ${c.issuer}: ${c.title} [${c.folderPath}]`
          ),
        ],
        'gold'
      );
      return;
    }

    if (base === 'cert') {
      const match = CERTIFICATES.find(
        (c) =>
          c.title.toLowerCase().includes(argStr) ||
          c.issuer.toLowerCase().includes(argStr) ||
          c.id.toLowerCase().includes(argStr)
      );
      if (!match || !argStr) {
        appendEntry(trimmed, ['Try "cert ibm" or "cert nptel".'], 'error');
        return;
      }
      appendEntry(
        trimmed,
        [
          `╔══ CERTIFICATE CREDENTIAL ══╗`,
          `  Issuer  : ${match.issuer}`,
          `  Title   : ${match.title}`,
          `  Focus   : ${match.category}`,
          `  Skills  : ${match.skills.join(', ')}`,
          `  Details : ${match.description}`,
        ],
        'gold'
      );
      return;
    }

    if (base === 'skills') {
      appendEntry(
        trimmed,
        SKILL_GROUPS.map((g) => `${g.group.padEnd(16, ' ')}: ${g.items.join(', ')}`)
      );
      return;
    }

    if (base === 'quotes' || base === 'quote') {
      const q = CODE_QUOTES[Math.floor(Math.random() * CODE_QUOTES.length)];
      appendEntry(
        trimmed,
        [`// [${q.category}] ${q.filename} — ${q.author}`, ...q.code.split('\n')],
        'emerald'
      );
      return;
    }

    if (base === 'contact' || base === 'social') {
      appendEntry(trimmed, [
        `Email    : ${PROFILE.email}`,
        `GitHub   : ${PROFILE.github}`,
        `LinkedIn : ${PROFILE.linkedin}`,
        `Phone    : ${PROFILE.phone}`,
      ]);
      return;
    }

    if (base === 'git-check' || base === 'sync') {
      appendEntry(
        trimmed,
        [
          `GIT CONTENT SYNC TELEMETRY (synced at ${SYNCED_AT})`,
          `  ./projects tracked folders     : ${GIT_TELEMETRY.projects.trackedFolders.length}`,
          `  ./projects active/new folders  : ${GIT_TELEMETRY.projects.changedFolders.length}`,
          `  ./certificates tracked folders : ${GIT_TELEMETRY.certificates.trackedFolders.length}`,
          `  ./certificates active folders  : ${GIT_TELEMETRY.certificates.changedFolders.length}`,
          '  Rule: Empty folders are left as-is. Any folder containing a .md file is auto-added.',
          '  Run "npm run sync" or commit via .githooks/pre-commit to refresh.',
        ],
        'gold'
      );
      return;
    }

    if (base === 'pose') {
      if (argStr === 'studio' || argStr === 'hoodie' || argStr === 'standing') {
        setPose(argStr);
        appendEntry(trimmed, [`Switched ASCII subject pose to "${argStr}".`], 'emerald');
      } else {
        appendEntry(trimmed, ['Valid poses: studio, hoodie, standing'], 'error');
      }
      return;
    }

    appendEntry(
      trimmed,
      [`Command not found: "${trimmed}". Type "help" or click a hint chip above.`],
      'error'
    );
  };

  useEffect(() => {
    if (initialTab && ['projects', 'experience', 'certificates', 'services', 'skills'].includes(initialTab)) {
      executeCommand(initialTab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTab]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_NAMES.find((cmd) => cmd.startsWith(val));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      if (history[nextIdx]) {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIndex - 1;
      if (nextIdx < 0) {
        setHistoryIndex(-1);
        setInput('');
      } else if (history[nextIdx]) {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div className="cli-overlay" role="dialog" aria-label="Interactive Portfolio CLI Mode">
      <div className={`cli-window ${expanded ? 'cli-expanded' : ''}`}>
        <div className="cli-titlebar">
          <div className="cli-titlebar-left">
            <span className="dot dot-red" />
            <span className="dot dot-amber" />
            <span className="dot dot-green" />
            <Terminal size={14} className="accent-gold" />
            <span className="cli-session-title">sumit@upadhyay-studio: ~/portfolio (CLI MODE)</span>
          </div>
          <div className="cli-titlebar-actions">
            <button
              type="button"
              className="cli-win-btn"
              onClick={() => setExpanded((e) => !e)}
              title="Toggle fullscreen terminal"
            >
              {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              type="button"
              className="cli-win-btn cli-exit-btn"
              onClick={onExit}
              aria-label="Exit CLI mode"
              title="Exit CLI mode"
            >
              <X size={17} /> <span>Exit to GUI</span>
            </button>
          </div>
        </div>

        <div className="cli-hints-strip" aria-label="Command hints for every tab">
          <span className="cli-hints-label">TAB HINTS:</span>
          {TAB_HINTS.map((item) => (
            <button
              key={item.tab}
              type="button"
              className="cli-hint-chip"
              onClick={() => executeCommand(item.command)}
              title={`Run "${item.command}"`}
            >
              <span className="hint-tab">{item.tab}</span>
              <code>{item.hint}</code>
            </button>
          ))}
        </div>

        <div className="cli-workspace">
          <aside className="cli-ascii-panel">
            <div className="ascii-header">
              <span>SUBJECT // ASCII RENDER</span>
              <div className="pose-switcher">
                {(['studio', 'hoodie', 'standing'] as AsciiPose[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`pose-btn ${pose === p ? 'active' : ''}`}
                    onClick={() => setPose(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <pre className="ascii-art" aria-label={`ASCII portrait of Sumit Upadhyay (${pose})`}>
              {ASCII_PORTRAITS[pose]}
            </pre>
            <div className="ascii-caption">
              <div>
                <strong>{PROFILE.name}</strong>
              </div>
              <div className="ascii-sub">Full-Stack · AI · MLOps · Security</div>
            </div>
          </aside>

          <div className="cli-terminal-pane" onClick={() => inputRef.current?.focus()}>
            <div className="cli-output-log">
              {entries.map((entry) => (
                <div key={entry.id} className="cli-entry">
                  <div className="cli-cmd-echo">
                    <span className="prompt-user">sumit@studio</span>
                    <span className="prompt-sep">:</span>
                    <span className="prompt-path">~</span>
                    <span className="prompt-sigil">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <pre className={`cli-cmd-result accent-${entry.accent || 'default'}`}>
                    {entry.lines.join('\n')}
                  </pre>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>

            <div className="cli-input-row">
              <span className="prompt-user">sumit@studio</span>
              <span className="prompt-sep">:</span>
              <span className="prompt-path">~</span>
              <span className="prompt-sigil">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type a command (try "projects", "experience", "certificates", "quotes", "help")...'
                aria-label="CLI command input"
                spellCheck={false}
                autoComplete="off"
              />
              <button
                type="button"
                className="cli-enter-btn"
                onClick={() => executeCommand(input)}
                aria-label="Run command"
              >
                <CornerDownLeft size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
