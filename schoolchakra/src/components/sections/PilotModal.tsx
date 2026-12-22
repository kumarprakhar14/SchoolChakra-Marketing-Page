'use client';

import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Building,
  Phone,
  Mail,
  Building2,
  GraduationCap,
  BookOpen,
  Users,
  User,
  Check,
  AlertCircle,
} from 'lucide-react';
import { useTheme, useUI } from '../../contexts';
import { getWhatsAppPhone } from '../../config/env';
import { Link } from '../../router';
import { Button, Badge, SelectDropdown, type SelectOption } from '../ui';
import { openCalModal, type CalBookingDetails } from '../../utils/cal';
import {
  submitLeadToGoogleSheets,
  logCalBookingToGoogleSheets,
  generateSubmissionId,
} from '../../services/leadService';

const DESIGNATION_OPTIONS: readonly SelectOption[] = [
  { value: 'Administrator/Trustee', label: 'Administrator/Trustee', icon: <Building2 className="w-3.5 h-3.5" /> },
  { value: 'Principal', label: 'Principal', icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { value: 'Teacher', label: 'Teacher', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { value: 'Parent', label: 'Parent', icon: <Users className="w-3.5 h-3.5" /> },
  { value: 'Other', label: 'Other', icon: <User className="w-3.5 h-3.5" /> },
] as const;

interface FormErrors {
  schoolName?: string;
  contactName?: string;
  designation?: string;
  phone?: string;
  email?: string;
  privacyAccepted?: string;
}

function FieldWarning({ message }: { message?: string }) {
  return (
    <div
      aria-hidden={!message}
      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
        message ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        <p
          role={message ? 'alert' : undefined}
          className="mt-1 flex items-center gap-1.5 text-xs font-normal text-rose-600/90 leading-snug"
        >
          <AlertCircle className="w-[13px] h-[13px] shrink-0" />
          <span>{message || '\u00A0'}</span>
        </p>
      </div>
    </div>
  );
}

export function PilotModal() {
  const { theme } = useTheme();
  const {
    isPilotModalOpen,
    setIsPilotModalOpen,
    pilotSubmitted,
    setPilotSubmitted,
    pilotSchoolName,
    setPilotSchoolName,
    pilotContactName,
    setPilotContactName,
    pilotContact,
    setPilotContact,
  } = useUI();

  // Local state for new fields, submission, Cal.com booking sync, and error handling
  const [designation, setDesignation] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionId, setSubmissionId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedBookingDate, setConfirmedBookingDate] = useState<string | null>(null);
  const [isCalOpening, setIsCalOpening] = useState(false);

  const closeModal = () => {
    setErrors({});
    setSubmitError(null);
    setIsPilotModalOpen(false);
  };

  // Close on Escape & prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setErrors({});
        setSubmitError(null);
        setIsPilotModalOpen(false);
      }
    };
    if (isPilotModalOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isPilotModalOpen, setIsPilotModalOpen]);

  if (!isPilotModalOpen) return null;

  const trimmedSchoolName = pilotSchoolName.trim();
  const trimmedName = pilotContactName.trim();
  const trimmedPhone = pilotContact.trim();
  const trimmedEmail = email.trim();
  const combinedContact = trimmedEmail ? `${trimmedPhone} | ${trimmedEmail}` : trimmedPhone;

  const validateField = (field: keyof FormErrors, value: string | boolean): string | undefined => {
    switch (field) {
      case 'schoolName':
        return String(value).trim() ? undefined : 'Please enter your school name.';
      case 'contactName':
        return String(value).trim() ? undefined : 'Please enter your name.';
      case 'designation':
        return String(value).trim() ? undefined : 'Please select your designation.';
      case 'phone': {
        const trimmed = String(value).trim();
        if (!trimmed) return 'Please enter your phone number.';
        if (trimmed.replace(/\D/g, '').length < 10) {
          return 'Please enter a valid 10-digit phone number.';
        }
        return undefined;
      }
      case 'email': {
        const trimmed = String(value).trim();
        if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      }
      case 'privacyAccepted':
        return value ? undefined : 'Please agree to the Privacy Policy to continue.';
    }
  };

  const handleBlur = (field: keyof FormErrors, value: string | boolean) => {
    const message = validateField(field, value);
    setErrors((prev) => {
      if (prev[field] === message) return prev;
      const next = { ...prev };
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateForm = (): FormErrors => {
    const next: FormErrors = {};
    const fields: Array<[keyof FormErrors, string | boolean]> = [
      ['schoolName', pilotSchoolName],
      ['contactName', pilotContactName],
      ['designation', designation],
      ['phone', pilotContact],
      ['email', email],
      ['privacyAccepted', privacyAccepted],
    ];
    for (const [field, value] of fields) {
      const msg = validateField(field, value);
      if (msg) next[field] = msg;
    }
    return next;
  };

  // 1. Submit Form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstFieldId = validationErrors.schoolName
        ? 'pilot-school-name'
        : validationErrors.contactName
          ? 'pilot-contact-name'
          : validationErrors.designation
            ? 'pilot-designation'
            : validationErrors.phone
              ? 'pilot-phone'
              : validationErrors.email
                ? 'pilot-email'
                : 'pilot-privacy-policy';
      document.getElementById(firstFieldId)?.focus();
      return;
    }
    setErrors({});

    setIsSubmitting(true);
    setSubmitError(null);

    const newSubId = generateSubmissionId();
    setSubmissionId(newSubId);

    try {
      await submitLeadToGoogleSheets({
        submissionId: newSubId,
        schoolName: trimmedSchoolName,
        contactName: trimmedName,
        designation,
        phone: trimmedPhone,
        email: trimmedEmail || undefined,
        contact: combinedContact,
        privacyAccepted,
      });

      setPilotSubmitted(true);
    } catch (err: unknown) {
      console.error('[SchoolChakra] Submission error:', err);
      setSubmitError(
        "We couldn't send your details just now, but they're saved on this device. You can still pick a time below."
      );
      setPilotSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. Open Walkthrough Scheduler
  const handleOpenCal = async () => {
    setIsCalOpening(true);

    try {
      await openCalModal({
        schoolName: trimmedSchoolName,
        contactName: trimmedName,
        designation,
        phone: trimmedPhone,
        email: trimmedEmail || undefined,
        contact: combinedContact,
        brandColor: theme.hex,
        onBookingOrReschedule: async (details: CalBookingDetails) => {
          const bookedTime = details.confirmedDateText || details.date || 'Confirmed Walkthrough';
          setConfirmedBookingDate(bookedTime);

          await logCalBookingToGoogleSheets({
            submissionId: submissionId || generateSubmissionId(),
            scheduledDate: bookedTime,
            calBookingUid: details.bookingUid,
            schoolName: trimmedSchoolName,
            contactName: trimmedName,
            designation,
            phone: trimmedPhone,
            email: trimmedEmail || undefined,
            contact: combinedContact,
            isReschedule: details.isReschedule,
          });
        },
      });
    } catch (err) {
      console.warn('[SchoolChakra] Walkthrough scheduler launcher:', err);
    } finally {
      setIsCalOpening(false);
    }
  };

  // 3. Build WhatsApp Direct Link
  const cleanPhone = getWhatsAppPhone();
  const whatsappLines = [
    `Hi SchoolChakra Team! We just submitted our founding pilot request for *${
      trimmedSchoolName || 'Our School'
    }*.`,
    `Name: ${trimmedName}${designation ? ` (${designation})` : ''}`,
    `Phone: ${trimmedPhone}`,
    ...(trimmedEmail ? [`Email: ${trimmedEmail}`] : []),
    `Reference ID: ${submissionId || 'NEW-LEAD'}`,
    'Would love to connect with your team for our sandbox walkthrough!',
  ];
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappLines.join('\n'))}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-6 sm:pt-[8vh] pb-6 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pilot-modal-title"
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-5 sm:p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 max-h-[calc(100vh-3rem)] sm:max-h-none overflow-y-auto sm:overflow-visible transition-[box-shadow] duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ═══ STEP 1: INITIAL FORM ═══ */}
        {!pilotSubmitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2 pr-8">
              <Badge variant="theme" size="sm" className="whitespace-normal text-[10px] sm:text-[11px]">
                FOUNDING PILOT COHORT • ROLLING INTAKE
              </Badge>
            </div>

            <h3 id="pilot-modal-title" className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 pr-6">
              Apply for Founding School Pilot
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">
              We&rsquo;ll set up a private demo of SchoolChakra in your school&rsquo;s brand colors and walk your leadership through the Admin, Teacher, Accounts, and Student screens.
            </p>

            {submitError && (
              <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3 text-xs sm:text-sm">
              {/* Field 1: School / Institution Name* */}
              <div>
                <label htmlFor="pilot-school-name" className="block font-semibold text-slate-700 mb-1">
                  School / Institution Name *
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="pilot-school-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.schoolName) || undefined}
                    value={pilotSchoolName}
                    onChange={(e) => {
                      setPilotSchoolName(e.target.value);
                      clearError('schoolName');
                    }}
                    onBlur={() => handleBlur('schoolName', pilotSchoolName)}
                    placeholder="e.g., Heritage International School, Pune"
                    className={`w-full pl-10 pr-3.5 py-2 rounded-xl border transition-colors text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.schoolName
                        ? 'border-rose-400 ring-2 ring-rose-500/15 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-slate-300 hover:border-slate-400 focus:border-brand focus:ring-[var(--brand-ring)]'
                    }`}
                  />
                </div>
                <FieldWarning message={errors.schoolName} />
              </div>

              {/* Fields 2 & 3: Your Name* + Designation* */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                <div>
                  <label htmlFor="pilot-contact-name" className="block font-semibold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    id="pilot-contact-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.contactName) || undefined}
                    value={pilotContactName}
                    onChange={(e) => {
                      setPilotContactName(e.target.value);
                      clearError('contactName');
                    }}
                    onBlur={() => handleBlur('contactName', pilotContactName)}
                    placeholder="e.g., Dr. Rajesh Sharma"
                    className={`w-full px-3.5 py-2 rounded-xl border transition-colors text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.contactName
                        ? 'border-rose-400 ring-2 ring-rose-500/15 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-slate-300 hover:border-slate-400 focus:border-brand focus:ring-[var(--brand-ring)]'
                    }`}
                  />
                  <FieldWarning message={errors.contactName} />
                </div>

                <div>
                  <label htmlFor="pilot-designation" className="block font-semibold text-slate-700 mb-1">
                    Designation *
                  </label>
                  <SelectDropdown
                    id="pilot-designation"
                    required
                    value={designation}
                    onChange={(nextValue) => {
                      setDesignation(nextValue);
                      clearError('designation');
                    }}
                    onBlur={() => handleBlur('designation', designation)}
                    options={DESIGNATION_OPTIONS}
                    placeholder="Select designation"
                    error={errors.designation}
                  />
                </div>
              </div>

              {/* Field 4: Phone Number* */}
              <div>
                <label htmlFor="pilot-phone" className="block font-semibold text-slate-700 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="pilot-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(errors.phone) || undefined}
                    value={pilotContact}
                    onChange={(e) => {
                      setPilotContact(e.target.value);
                      clearError('phone');
                    }}
                    onBlur={() => handleBlur('phone', pilotContact)}
                    placeholder="+91 98765 43210"
                    className={`w-full pl-10 pr-3.5 py-2 rounded-xl border transition-colors text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-rose-400 ring-2 ring-rose-500/15 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-slate-300 hover:border-slate-400 focus:border-brand focus:ring-[var(--brand-ring)]'
                    }`}
                  />
                </div>
                <FieldWarning message={errors.phone} />
              </div>

              {/* Field 5: Email (Optional) */}
              <div>
                <label htmlFor="pilot-email" className="block font-semibold text-slate-700 mb-1">
                  Email <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="pilot-email"
                    type="email"
                    aria-invalid={Boolean(errors.email) || undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    onBlur={() => handleBlur('email', email)}
                    placeholder="principal@school.edu.in"
                    className={`w-full pl-10 pr-3.5 py-2 rounded-xl border transition-colors text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400 ring-2 ring-rose-500/15 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-slate-300 hover:border-slate-400 focus:border-brand focus:ring-[var(--brand-ring)]'
                    }`}
                  />
                </div>
                <FieldWarning message={errors.email} />
              </div>

              {/* Privacy Policy Agreement Checkbox */}
              <div>
                <label
                  htmlFor="pilot-privacy-policy"
                  className="inline-flex items-center gap-2 cursor-pointer select-none text-xs text-slate-600 leading-5 group"
                >
                  <span className="relative flex h-4 w-4 flex-none items-center justify-center leading-none">
                    <input
                      id="pilot-privacy-policy"
                      type="checkbox"
                      required
                      aria-invalid={Boolean(errors.privacyAccepted) || undefined}
                      checked={privacyAccepted}
                      onChange={(e) => {
                        setPrivacyAccepted(e.target.checked);
                        clearError('privacyAccepted');
                      }}
                      className="peer absolute inset-0 m-0 h-4 w-4 cursor-pointer opacity-0"
                    />
                    <span
                      aria-hidden="true"
                      className={`box-border flex h-4 w-4 flex-none items-center justify-center rounded-full border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--brand-ring)] peer-focus-visible:ring-offset-1 ${
                        privacyAccepted
                          ? 'bg-brand border-brand text-white'
                          : errors.privacyAccepted
                            ? 'bg-rose-50 border-rose-400 text-white'
                            : 'bg-white border-slate-300 group-hover:border-slate-400'
                      }`}
                    >
                      <Check
                        className={`w-2.5 h-2.5 shrink-0 stroke-[3] transition-opacity duration-150 ${
                          privacyAccepted ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </span>
                  </span>
                  <span>
                    I agree to the{' '}
                    <Link
                      to="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand underline underline-offset-2 hover:opacity-80"
                    >
                      Privacy Policy
                    </Link>
                    . *
                  </span>
                </label>
                <FieldWarning message={errors.privacyAccepted} />
              </div>

              <div className="pt-0.5">
                <Button
                  type="submit"
                  fullWidth
                  size="md"
                  className="py-2.5 text-sm sm:text-base"
                  disabled={isSubmitting}
                  rightIcon={
                    isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )
                  }
                >
                  {isSubmitting ? 'Sending…' : 'Request my free walkthrough'}
                </Button>
              </div>

              <p className="text-[11px] text-center text-slate-500">
                We only use your details to set up your pilot, and we never share them.
              </p>
            </form>
          </div>
        ) : (
          /* ═══ STEP 2: SUCCESS VIEW WITH ONE CLEAR NEXT STEP ═══ */
          <div className="text-center py-2 space-y-5 animate-in fade-in duration-300">
            {/* Top Success Badge */}
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-mono font-bold text-slate-700 mb-2 border border-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                REF: {submissionId || 'SC-PILOT-CONFIRMED'}
              </div>
              <h3 id="pilot-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Thank you. We&apos;ve received your request for {trimmedSchoolName || 'your school'}.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1 leading-relaxed">
                Pick a time now, or we&apos;ll call you within one working day.
              </p>
            </div>

            {/* Confirmed Walkthrough Banner */}
            {confirmedBookingDate && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-1 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Walkthrough confirmed!</span>
                </div>
                <div className="text-xs text-emerald-800 pl-6">
                  Scheduled for: <strong className="font-semibold">{confirmedBookingDate}</strong>
                </div>
              </div>
            )}

            {/* One primary next step */}
            <div className="space-y-3 pt-1">
              <Button
                type="button"
                onClick={handleOpenCal}
                disabled={isCalOpening}
                fullWidth
                size="lg"
                className="text-sm sm:text-base px-4 sm:px-6"
              >
                {isCalOpening && <Loader2 className="w-4 h-4 animate-spin mr-2 shrink-0" />}
                Pick a time for your 20-minute walkthrough
              </Button>

              {/* Quiet WhatsApp text link */}
              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-600 hover:text-slate-900 underline transition-colors"
                >
                  Prefer WhatsApp? Message the founder
                </a>
              </div>
            </div>

            {/* Back Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer py-1"
              >
                Done • Back to Interactive Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
