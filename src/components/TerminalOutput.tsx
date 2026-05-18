import type { HistoryEntry } from '../types/terminal';

interface Props {
  entry: HistoryEntry;
}

export default function TerminalOutput({ entry }: Props) {
  return (
    <div className="mb-3 leading-relaxed">
      {entry.command !== undefined && (
        <div className="flex items-center gap-2 mb-1">
          <span className="text-green-400 select-none shrink-0">visitor@mohamed-cv:~$</span>
          <span className="text-gray-100">{entry.command}</span>
        </div>
      )}
      <div>{entry.output}</div>
    </div>
  );
}
