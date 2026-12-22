'use client';

import type { ComponentProps, ReactNode } from 'react';
import { useUI } from '../../contexts';
import { Button } from '../ui';

interface PilotTriggerButtonProps
  extends Omit<ComponentProps<typeof Button>, 'onClick' | 'children'> {
  children: ReactNode;
  useBrandBg?: boolean;
}

export function PilotTriggerButton({
  children,
  useBrandBg = false,
  className = '',
  ...props
}: PilotTriggerButtonProps) {
  const { openPilotModal } = useUI();

  return (
    <Button
      type="button"
      onClick={openPilotModal}
      className={`${useBrandBg ? 'bg-brand' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Button>
  );
}

export function PilotFooterTrigger() {
  const { openPilotModal } = useUI();

  return (
    <button
      type="button"
      onClick={openPilotModal}
      className="text-xs font-semibold text-brand hover:underline cursor-pointer"
    >
      Apply for the Founding Pilot →
    </button>
  );
}
