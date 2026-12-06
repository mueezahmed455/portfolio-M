import type { Metadata } from 'next';
import { TerminalShell } from '@/components/interactive/TerminalShell';
import styles from '@/components/interactive/TerminalShell.module.css';

export const metadata: Metadata = {
  title: 'Shell',
  description:
    'A browser shell over the portfolio: neofetch, project case studies, the public repository index, experience and contact — typed, clicked or tab-completed.',
};

export default function ShellPage() {
  return (
    <main id="main-content" className={styles.page}>
      <TerminalShell />
    </main>
  );
}
