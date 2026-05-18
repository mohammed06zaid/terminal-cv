export default function TerminalHeader() {
  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-[#1e1e1e] border-b border-[#2a2a2a] rounded-t-xl shrink-0">
      <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
      <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
      <span className="ml-4 text-[#555] text-sm select-none">
        visitor@mohamed-cv — terminal
      </span>
    </div>
  );
}
