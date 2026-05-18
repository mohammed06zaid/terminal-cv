import type { KeyboardEvent, RefObject } from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (cmd: string) => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
}

export default function TerminalInput({
  value,
  onChange,
  onSubmit,
  onHistoryUp,
  onHistoryDown,
  inputRef,
  disabled = false,
}: Props) {
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    switch (e.key) {
      case 'Enter':
        onSubmit(value);
        break;
      case 'ArrowUp':
        e.preventDefault();
        onHistoryUp();
        break;
      case 'ArrowDown':
        e.preventDefault();
        onHistoryDown();
        break;
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-green-400 select-none shrink-0">visitor@mohamed-cv:~$</span>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className="flex-1 bg-transparent text-gray-100 outline-none caret-green-400 font-mono min-w-0"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        autoCapitalize="none"
        aria-label="Terminal-Eingabe"
      />
    </div>
  );
}
