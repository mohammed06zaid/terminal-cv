import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import TerminalHeader from './TerminalHeader';
import TerminalInput from './TerminalInput';
import TerminalOutput from './TerminalOutput';
import type { HistoryEntry } from '../types/terminal';
import {
  profile as cvProfile,
  education as cvEducation,
  projects as cvProjects,
  skills as cvSkills,
  languages as cvLanguages,
  contact as cvContact,
} from '../data/cvData';

// ─── Shared primitives ────────────────────────────────────────────────────────

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-xs bg-[#0f2d1f] text-green-400 border border-green-900 rounded px-2 py-0.5 mr-1.5 mb-1.5">
      {children}
    </span>
  );
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-3">
      <div className="text-cyan-500 font-semibold mb-1">▸ {label}</div>
      {children}
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3 mb-0.5 flex-wrap">
      <span className="text-gray-500 w-28 shrink-0">{k}</span>
      <span className="text-gray-200">{v}</span>
    </div>
  );
}

function Rule() {
  return <div className="text-[#2a4a2a] my-2 select-none">{'─'.repeat(54)}</div>;
}

// ─── Command output components ────────────────────────────────────────────────

function BootLine({ text }: { text: string }) {
  return (
    <div className="text-green-700 text-sm">
      <span className="text-green-900">› </span>
      {text}
    </div>
  );
}

function WelcomeOutput() {
  return (
    <div className="mt-1">
      <Rule />
      <div className="mt-2 mb-1">
        <div className="text-gray-500 text-sm">Willkommen im CV-Terminal von</div>
        <div className="text-white font-bold text-xl tracking-wide mt-0.5">
          Mohamed Faraj Zaid
        </div>
        <div className="text-yellow-400 mt-0.5">Informatikstudent │ Systems Engineering</div>
      </div>
      <Rule />
      <div className="mt-2 text-gray-500 text-sm">
        Tippe{' '}
        <span className="text-cyan-400 font-mono">'help'</span>
        {' '}um alle verfügbaren Befehle zu sehen.
      </div>
    </div>
  );
}

function HelpOutput() {
  const commands = [
    { cmd: 'profile',   desc: 'Profil anzeigen'                   },
    { cmd: 'education', desc: 'Ausbildung anzeigen'                },
    { cmd: 'projects',  desc: 'Projekte anzeigen'                  },
    { cmd: 'skills',    desc: 'Fähigkeiten anzeigen'               },
    { cmd: 'languages', desc: 'Sprachkenntnisse anzeigen'          },
    { cmd: 'contact',   desc: 'Kontaktinformationen anzeigen'      },
    { cmd: 'download',  desc: 'Lebenslauf als PDF herunterladen'   },
    { cmd: 'clear',     desc: 'Terminal leeren'                    },
    { cmd: 'help',      desc: 'Zeige diese Hilfe'                  },
  ];
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-2">Verfügbare Befehle:</div>
      <div className="space-y-1">
        {commands.map(({ cmd, desc }) => (
          <div key={cmd} className="flex gap-3">
            <span className="text-yellow-400 font-mono w-24 shrink-0">{cmd}</span>
            <span className="text-gray-400">{desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileOutput() {
  return (
    <div>
      <div className="text-cyan-400 font-bold text-lg">{cvProfile.name}</div>
      <div className="text-yellow-400 mb-3">{cvProfile.title}</div>
      <div className="text-gray-300 leading-relaxed max-w-2xl">{cvProfile.summary}</div>
    </div>
  );
}

function EducationOutput() {
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-3">Ausbildung</div>
      <div className="space-y-4">
        {cvEducation.map((edu, i) => (
          <div key={i} className="border-l-2 border-green-800 pl-4">
            <div className="text-white font-semibold">{edu.degree}</div>
            <div className="text-gray-300 text-sm mt-0.5">{edu.institution}</div>
            <div className="text-yellow-600 text-xs mt-0.5">{edu.period}</div>
            <div className="text-cyan-700 text-xs mt-0.5">{edu.focus}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsOutput() {
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-3">Projekte</div>
      <div className="space-y-5">
        {cvProjects.map((p, i) => (
          <div key={i} className="border-l-2 border-yellow-800 pl-4">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-gray-600 text-xs font-mono">
                [{String(i + 1).padStart(2, '0')}]
              </span>
              <span className="text-white font-semibold">{p.title}</span>
              <span className="text-gray-600 text-xs">— {p.context}</span>
            </div>
            <div className="flex flex-wrap mt-2">
              {p.technologies.map(tech => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
            <div className="text-gray-400 text-sm mt-1 leading-relaxed max-w-2xl">
              {p.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsOutput() {
  const hardSections: Array<{ label: string; items: string[] }> = [
    { label: 'Programmiersprachen',  items: cvSkills.languages    },
    { label: 'Webentwicklung',       items: cvSkills.web          },
    { label: 'KI-Integration',       items: cvSkills.ai           },
    { label: 'Systeme',              items: cvSkills.systems      },
    { label: 'Grundlagen',           items: cvSkills.fundamentals },
  ];
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-1">Hard Skills</div>
      {hardSections.map(({ label, items }) => (
        <Block key={label} label={label}>
          <div className="flex flex-wrap">
            {items.map(item => <Chip key={item}>{item}</Chip>)}
          </div>
        </Block>
      ))}

      <Block label="Soft Skills">
        <div className="space-y-1 mt-1">
          {cvSkills.soft.map(({ name, description }) => (
            <div key={name} className="flex gap-3 flex-wrap">
              <span className="text-yellow-400 w-28 shrink-0">{name}</span>
              <span className="text-gray-400 text-sm">{description}</span>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}

function LanguagesOutput() {
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-2">Sprachkenntnisse</div>
      <div className="space-y-1">
        {cvLanguages.map(lang => (
          <div key={lang.name} className="flex gap-3">
            <span className="text-yellow-400 w-24 shrink-0">{lang.name}</span>
            <span className="text-gray-300">{lang.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactOutput() {
  return (
    <div>
      <div className="text-cyan-400 font-semibold mb-2">Kontaktinformationen</div>
      <div className="space-y-1">
        <KV k="Name"          v={cvContact.name}      />
        <KV k="Adresse"       v={cvContact.address}   />
        <KV k="E-Mail"        v={cvContact.email}     />
        <KV k="Telefon"       v={cvContact.phone}     />
        <KV k="Geburtsdatum"  v={cvContact.birthdate} />
        <KV k="LinkedIn"      v={cvContact.linkedin}  />
        <KV k="GitHub"        v={cvContact.github}    />
      </div>
    </div>
  );
}

function DownloadOutput() {
  useEffect(() => {
    const a = document.createElement('a');
    a.href = '/CV.pdf';
    a.download = 'Mohamed_Faraj_Zaid_CV.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, []);

  return (
    <div>
      <div className="text-green-400">✓ Download wird gestartet…</div>
      <div className="text-gray-500 text-sm mt-0.5">
        Datei:{' '}
        <span className="text-gray-300">Mohamed_Faraj_Zaid_CV.pdf</span>
      </div>
      <div className="text-gray-600 text-xs mt-1">
        Falls der Download nicht startet:{' '}
        <a
          href="/CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-500 hover:text-cyan-300 underline"
        >
          Hier klicken
        </a>
      </div>
    </div>
  );
}

function ErrorOutput({ cmd }: { cmd: string }) {
  return (
    <div>
      <div className="text-red-400">
        bash: {cmd}: Befehl nicht gefunden
      </div>
      <div className="text-gray-600 text-sm mt-0.5">
        Tippe{' '}
        <span className="text-cyan-400 font-mono">'help'</span>
        {' '}um alle verfügbaren Befehle zu sehen.
      </div>
    </div>
  );
}

// ─── Boot sequence config ─────────────────────────────────────────────────────

const BOOT_LINES = [
  { delay: 150,  text: 'Booting CV Terminal...' },
  { delay: 550,  text: 'Loading profile...'      },
  { delay: 950,  text: 'System bereit.'          },
];
const WELCOME_DELAY = 1250;

// ─── Main component ───────────────────────────────────────────────────────────

export default function Terminal() {
  const [history, setHistory]       = useState<HistoryEntry[]>([]);
  const [input, setInput]           = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [booting, setBooting]       = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  function getId() {
    return nextId.current++;
  }

  function addSystemEntry(output: ReactNode) {
    setHistory(prev => [...prev, { id: getId(), output }]);
  }

  // Boot animation — fires once on mount
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    BOOT_LINES.forEach(({ delay, text }) => {
      timers.push(
        setTimeout(() => addSystemEntry(<BootLine text={text} />), delay),
      );
    });

    timers.push(
      setTimeout(() => {
        addSystemEntry(<WelcomeOutput />);
        setBooting(false);
      }, WELCOME_DELAY),
    );

    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll to bottom whenever history changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input once booting is done
  useEffect(() => {
    if (!booting) inputRef.current?.focus();
  }, [booting]);

  function handleSubmit(cmd: string) {
    const trimmed = cmd.trim();
    setInput('');
    setHistoryIdx(-1);

    if (!trimmed) return;

    setCmdHistory(prev => [trimmed, ...prev]);

    if (trimmed.toLowerCase() === 'clear') {
      nextId.current = 0;
      setHistory([{ id: getId(), output: <WelcomeOutput /> }]);
      return;
    }

    let output: ReactNode;
    switch (trimmed.toLowerCase()) {
      case 'help':      output = <HelpOutput />;           break;
      case 'profile':   output = <ProfileOutput />;        break;
      case 'education': output = <EducationOutput />;      break;
      case 'projects':  output = <ProjectsOutput />;       break;
      case 'skills':    output = <SkillsOutput />;         break;
      case 'languages': output = <LanguagesOutput />;      break;
      case 'contact':   output = <ContactOutput />;        break;
      case 'download':  output = <DownloadOutput />;       break;
      default:          output = <ErrorOutput cmd={trimmed} />; break;
    }

    setHistory(prev => [
      ...prev,
      { id: getId(), command: trimmed, output },
    ]);
  }

  function handleHistoryUp() {
    if (!cmdHistory.length) return;
    const newIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
    setHistoryIdx(newIdx);
    setInput(cmdHistory[newIdx]);
  }

  function handleHistoryDown() {
    if (historyIdx <= 0) {
      setHistoryIdx(-1);
      setInput('');
      return;
    }
    const newIdx = historyIdx - 1;
    setHistoryIdx(newIdx);
    setInput(cmdHistory[newIdx]);
  }

  return (
    <div
      className="w-full max-w-4xl mx-auto rounded-xl shadow-2xl overflow-hidden border border-[#2a2a2a] flex flex-col"
      style={{ height: 'min(820px, calc(100svh - 32px))' }}
      onClick={() => inputRef.current?.focus()}
    >
      <TerminalHeader />

      {/* Scrollable output area */}
      <div className="flex-1 overflow-y-auto bg-[#0d0d0d] p-5 font-mono text-sm terminal-body">
        {history.map(entry => (
          <TerminalOutput key={entry.id} entry={entry} />
        ))}

        {!booting && (
          <TerminalInput
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            onHistoryUp={handleHistoryUp}
            onHistoryDown={handleHistoryDown}
            inputRef={inputRef}
          />
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
