'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { LoginModal } from '@/components/LoginModal';
import { SyncBar } from '@/components/SyncBar';
import { Header } from '@/components/Header';
import { TabsNav, type TabKey } from '@/components/TabsNav';
import { GoalPop } from '@/components/GoalPop';
import { CertModal } from '@/components/CertModal';
import { RankingSection } from '@/components/sections/RankingSection';
import { DashboardSection } from '@/components/sections/DashboardSection';
import { HonoresSection } from '@/components/sections/HonoresSection';
import { PlayersSection } from '@/components/sections/PlayersSection';
import { GruposSection } from '@/components/sections/GruposSection';
import { ElimSection } from '@/components/sections/ElimSection';
import { RulesSection } from '@/components/sections/RulesSection';
import { EquiposSection } from '@/components/sections/EquiposSection';
import { AuditoriaSection } from '@/components/sections/AuditoriaSection';

export default function Page() {
  const initFromStorage = useGame((s) => s.initFromStorage);
  const initFirebase = useGame((s) => s.initFirebase);
  const myName = useGame((s) => s.myName);
  const loginOpen = useGame((s) => s.loginOpen);

  const [tab, setTab] = useState<TabKey>('grupos');

  // On first mount: restore session + start Firebase sync.
  useEffect(() => {
    initFromStorage();
    initFirebase();
  }, [initFromStorage, initFirebase]);

  // While the login modal is open and there's no user, render only the modal.
  if (loginOpen && !myName) {
    return (
      <div className="app-shell">
        <LoginModal />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <SyncBar />
      <Header />
      <TabsNav active={tab} onChange={setTab} />

      <main className="app-main w-full mx-auto max-w-[1100px] px-4 md:px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {tab === 'grupos' && <GruposSection />}
            {tab === 'ranking' && <RankingSection />}
            {tab === 'dashboard' && <DashboardSection />}
            {tab === 'honores' && <HonoresSection />}
            {tab === 'players' && <PlayersSection />}
            {tab === 'elim' && <ElimSection />}
            {tab === 'rules' && <RulesSection />}
            {tab === 'equipos' && <EquiposSection />}
            {tab === 'auditoria' && <AuditoriaSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Overlays */}
      <LoginModal />
      <GoalPop />
      <CertModal />
    </div>
  );
}

function Footer() {
  return (
    <footer
      className="mt-auto px-5 py-4 text-center text-[11px] text-muted-ink"
      style={{
        background: 'rgba(4,8,14,.92)',
        borderTop: '1px solid var(--edge)',
      }}
    >
      <div className="max-w-[1100px] mx-auto">
        <span className="font-display tracking-wider text-[var(--gold)]">
          ⚽ Super Mundial 2026 — El Emperador
        </span>{' '}
        · Hecho con Firebase + Next.js · Honores gracisos incluidos 🏅
      </div>
    </footer>
  );
}
