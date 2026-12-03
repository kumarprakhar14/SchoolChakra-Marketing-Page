'use client';

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ChecklistItem, SuperAdminFlags } from '../../types';
import { UIContext } from './ui-context';

const initialChecklistItems: ChecklistItem[] = [
  { id: 1, label: 'Configure Academic Classes & Sections', done: true },
  { id: 2, label: 'Import Students & Fee Ledger via CSV Wizard', done: true },
  { id: 3, label: 'Assign Subject Teachers & Period Slots', done: true },
  { id: 4, label: 'Set Brand Color & Upload School Logo', done: true },
  { id: 5, label: 'Broadcast Welcome Notice to Parents & Staff', done: false },
];

const initialSuperAdminFlags: SuperAdminFlags = {
  upiVerification: true,
  csvFeeWizard: true,
  autoFinalize48h: true,
  whatsappAlerts: false,
};

function BookDemoQuerySync({
  isPilotModalOpen,
  openPilotModal,
}: {
  isPilotModalOpen: boolean;
  openPilotModal: () => void;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname() || '/';
  const router = useRouter();

  const isDemoQuery =
    searchParams.get('book')?.trim().toLowerCase() === 'demo';
  const prevDemoQueryRef = useRef(false);
  const prevModalOpenRef = useRef(isPilotModalOpen);

  useEffect(() => {
    const wasDemoQuery = prevDemoQueryRef.current;
    prevDemoQueryRef.current = isDemoQuery;

    if (isDemoQuery && !wasDemoQuery) {
      openPilotModal();
    }
  }, [isDemoQuery, openPilotModal]);

  useEffect(() => {
    const wasOpen = prevModalOpenRef.current;
    prevModalOpenRef.current = isPilotModalOpen;

    // Strip ?book=demo on close so back/repeat clicks work without immediately reopening.
    if (wasOpen && !isPilotModalOpen && isDemoQuery) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('book');
      const query = params.toString();
      const hash = typeof window !== 'undefined' ? window.location.hash : '';
      router.replace(`${pathname}${query ? `?${query}` : ''}${hash}`, {
        scroll: false,
      });
    }
  }, [isPilotModalOpen, isDemoQuery, pathname, router, searchParams]);

  return null;
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [heroDateRange, setHeroDateRange] = useState('Today');
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(initialChecklistItems);
  const [activeRole, setActiveRole] = useState('admin');
  const [upiProofStatus, setUpiProofStatus] = useState('pending');
  const [roleAttendanceState, setRoleAttendanceState] = useState('locked');
  const [superAdminFlags, setSuperAdminFlags] = useState<SuperAdminFlags>(initialSuperAdminFlags);
  const [bugStatus, setBugStatus] = useState('In Progress');
  const [csvStep, setCsvStep] = useState(4);
  const [ambiguitiesResolved, setAmbiguitiesResolved] = useState(false);
  const [invoiceStatus, setInvoiceStatus] = useState('PAID');
  const [bentoAttState, setBentoAttState] = useState('locked');
  const [presentCount, setPresentCount] = useState(38);
  const [selectedPeriodSlot, setSelectedPeriodSlot] = useState('P3-10A');
  const [conflictAttempt, setConflictAttempt] = useState(false);
  const [noticeAudiences, setNoticeAudiences] = useState<string[]>(['Students', 'Teachers']);
  const [noticeEdited, setNoticeEdited] = useState(true);
  const [isPilotModalOpen, setIsPilotModalOpen] = useState(false);
  const [pilotBoard, setPilotBoard] = useState('CBSE');
  const [pilotSize, setPilotSize] = useState('500–1,500');
  const [pilotLegacy, setPilotLegacy] = useState('Excel / Tally');
  const [pilotSchoolName, setPilotSchoolName] = useState('');
  const [pilotContactName, setPilotContactName] = useState('');
  const [pilotContact, setPilotContact] = useState('');
  const [pilotSubmitted, setPilotSubmitted] = useState(false);

  const completedChecklistCount = checklistItems.filter((i) => i.done).length;

  const toggleChecklist = (id: number) => {
    setChecklistItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const toggleAudience = (role: string) => {
    if (role === 'Everyone') {
      setNoticeAudiences(['Students', 'Teachers', 'Accounts']);
      return;
    }
    setNoticeAudiences((prev) => {
      const exists = prev.includes(role);
      const next = exists ? prev.filter((r) => r !== role) : [...prev, role];
      return next.length === 0 ? ['Students'] : next;
    });
    setNoticeEdited(true);
  };

  const openPilotModal = useCallback(() => {
    setPilotSubmitted(false);
    setIsPilotModalOpen(true);
  }, []);

  return (
    <UIContext.Provider
      value={{
        heroDateRange,
        setHeroDateRange,
        checklistItems,
        setChecklistItems,
        toggleChecklist,
        completedChecklistCount,
        activeRole,
        setActiveRole,
        upiProofStatus,
        setUpiProofStatus,
        roleAttendanceState,
        setRoleAttendanceState,
        superAdminFlags,
        setSuperAdminFlags,
        bugStatus,
        setBugStatus,
        csvStep,
        setCsvStep,
        ambiguitiesResolved,
        setAmbiguitiesResolved,
        invoiceStatus,
        setInvoiceStatus,
        bentoAttState,
        setBentoAttState,
        presentCount,
        setPresentCount,
        selectedPeriodSlot,
        setSelectedPeriodSlot,
        conflictAttempt,
        setConflictAttempt,
        noticeAudiences,
        setNoticeAudiences,
        toggleAudience,
        noticeEdited,
        setNoticeEdited,
        isPilotModalOpen,
        setIsPilotModalOpen,
        openPilotModal,
        pilotBoard,
        setPilotBoard,
        pilotSize,
        setPilotSize,
        pilotLegacy,
        setPilotLegacy,
        pilotSchoolName,
        setPilotSchoolName,
        pilotContactName,
        setPilotContactName,
        pilotContact,
        setPilotContact,
        pilotSubmitted,
        setPilotSubmitted,
      }}
    >
      <Suspense fallback={null}>
        <BookDemoQuerySync
          isPilotModalOpen={isPilotModalOpen}
          openPilotModal={openPilotModal}
        />
      </Suspense>
      {children}
    </UIContext.Provider>
  );
}
