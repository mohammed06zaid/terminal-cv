import type { ReactNode } from 'react';

export interface HistoryEntry {
  id: number;
  command?: string; // undefined = system/boot message (no prompt shown)
  output: ReactNode;
}
