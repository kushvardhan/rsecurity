"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import {
  NOT_SPECIFIED,
  OPENINGS,
  type JobOpening,
} from "@/src/data/careerOpenings";
import {
  getCareerApplicationErrors,
  getQualificationOptions,
  MAX_RESUME_BYTES,
  type CareerApplicationErrors,
  type CareerApplicationField,
  type CareerApplicationInput,
} from "@/src/lib/careerApplication";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useLenis } from "@/src/lib/lenis";

const FAQS = [
  {
    question: "Is there any fee to apply for these openings?",
    answer: "No. Applying through the Careers page is completely free.",
  },
  {
    question: "Can freshers apply for Security Guard or Housekeeping roles?",
    answer:
      "Yes. Security Guard is listed for freshers, and Housekeeping Staff accepts freshers or candidates with relevant experience. Applicants must still meet the qualification, age, eligibility, and any physical requirements shown for their chosen opening.",
  },
  {
    question: "What documents are required during recruitment?",
    answer:
      "Candidates invited for verification should bring original ID and qualification documents. A complete role-by-role checklist is not published. Contact the recruitment team to confirm any additional documents before attending.",
  },
  {
    question:
      "How are candidates selected for different positions and trainer trades?",
    answer:
      "Applications are reviewed against the eligibility, qualification, age, experience, and any physical requirements published for each opening. Trainer applicants choose one of the listed domains—Security, Sewing Machine Operator, Driving, or IT—and should have the stated one year of experience in the relevant sector. The page does not list additional selection stages; contact the recruitment team for role-specific details.",
  },
  {
    question: "What happens after I submit my application?",
    answer:
      "After a successful submission, the recruitment team reviews your details against the chosen opening's published requirements. Shortlisted applicants are contacted by call or message with interview or verification instructions. No review timeline is published; contact the recruitment team for an update.",
  },
];

function OpeningDetails({
  opening,
  headingId,
  onApply,
}: {
  opening: JobOpening;
  headingId: string;
  onApply: (opening: JobOpening) => void;
}) {
  const specifications = [
    { label: "Eligibility", value: opening.eligibility },
    { label: "Qualification", value: opening.qualification },
    { label: "Experience", value: opening.experience },
    { label: "Age", value: opening.age },
    { label: "Height", value: opening.height },
  ];

  return (
    <>
      <h3
        id={headingId}
        className="min-w-0 break-words font-careers-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] tracking-[-0.025em] text-[#252323] [overflow-wrap:anywhere]"
      >
        {opening.title}
      </h3>
      <p className="mt-2 break-words text-sm leading-6 text-[#6A6261] sm:text-base">
        {opening.employer === NOT_SPECIFIED
          ? "Employer not specified"
          : opening.employer}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-x-5 border-y border-[#D8D2D0] py-4 sm:mt-6 sm:gap-x-10 sm:py-5">
        <div className="min-w-0">
          <dt className="text-sm leading-5 text-[#6A6261]">Salary</dt>
          <dd className="mt-1 break-words text-lg font-semibold leading-6 text-[#7A1C1C] sm:text-xl sm:leading-7">
            {opening.salary}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm leading-5 text-[#6A6261]">Vacancies</dt>
          <dd className="mt-1 break-words text-lg font-semibold leading-6 text-[#292526] sm:text-xl sm:leading-7">
            {opening.vacancies}
          </dd>
        </div>
      </dl>

      <dl className="mt-5 grid grid-cols-1 gap-x-10 sm:mt-6 sm:grid-cols-2">
        {specifications.map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-3 border-b border-[#E5E0DE] py-3 sm:grid-cols-[minmax(6rem,0.42fr)_minmax(0,1fr)] sm:gap-4"
          >
            <dt className="text-sm leading-5 text-[#6A6261]">{label}</dt>
            <dd className="min-w-0 break-words text-sm leading-5 text-[#292526] sm:text-base sm:leading-6">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={() => onApply(opening)}
        className="mt-7 min-h-11 border border-[#7A1C1C] bg-[#7A1C1C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#641616] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
      >
        Apply for this Position
      </button>
    </>
  );
}

type FormValues = CareerApplicationInput;
type ValidationErrors = CareerApplicationErrors;

const VALIDATION_FIELDS = [
  "roleId",
  "fullName",
  "phone",
  "email",
  "location",
  "qualification",
  "experience",
  "resumeName",
] as const satisfies readonly CareerApplicationField[];

const FIELD_LABELS: Partial<Record<CareerApplicationField, string>> = {
  roleId: "Position applying for",
  fullName: "Full name",
  phone: "Mobile number",
  email: "Email address",
  location: "Current district / location",
  qualification: "Highest qualification",
  experience: "Work experience",
  resumeName: "Resume upload",
};

export default function CareersClient() {
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOpeningId, setSelectedOpeningId] = useState(OPENINGS[0].id);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [applicationDialogPresent, setApplicationDialogPresent] =
    useState(false);
  const [activeRole, setActiveRole] = useState<JobOpening>(OPENINGS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [thankYouData, setThankYouData] = useState(false);
  const submissionLockRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const applicationDialogRef = useRef<HTMLElement | null>(null);
  const applicationCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousApplicationFocusRef = useRef<HTMLElement | null>(null);
  const previousPageScrollRef = useRef<number | null>(null);
  const openingsRailRef = useRef<HTMLDivElement | null>(null);
  const openingsPinRef = useRef<HTMLElement | null>(null);
  const openingsListViewportRef = useRef<HTMLDivElement | null>(null);
  const openingsListContentRef = useRef<HTMLDivElement | null>(null);
  const openingsTravelRef = useRef(0);
  const mobileDetailBackButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileSelectedRowRef = useRef<HTMLButtonElement | null>(null);
  const mobileFocusTargetRef = useRef<"details" | "results" | null>(null);
  const lenisRef = useRef(lenis);
  const isSubmittingRef = useRef(isSubmitting);
  const fieldRefs = useRef<
    Partial<Record<CareerApplicationField, HTMLElement>>
  >({});

  useLayoutEffect(() => {
    lenisRef.current = lenis;
    isSubmittingRef.current = isSubmitting;
  }, [isSubmitting, lenis]);

  const [form, setForm] = useState<FormValues>({
    roleId: OPENINGS[0].id,
    fullName: "",
    phone: "",
    email: "",
    location: "",
    qualification: "",
    experience: "",
    resumeName: "",
  });

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!applicationDialogPresent) return;

    const scrollY = previousPageScrollRef.current ?? window.scrollY;
    const root = document.documentElement;
    const body = document.body;
    const previousRootStyles = {
      overflow: root.style.overflow,
      scrollbarGutter: root.style.scrollbarGutter,
      scrollBehavior: root.style.scrollBehavior,
    };
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    };

    lenisRef.current?.stop();
    root.style.overflow = "hidden";
    root.style.scrollbarGutter = "stable";
    root.style.scrollBehavior = "auto";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";
    applicationCloseButtonRef.current?.focus({ preventScroll: true });

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!isSubmittingRef.current) setDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = applicationDialogRef.current;
      if (!dialog) return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (
        event.shiftKey &&
        (activeElement === firstElement || !dialog.contains(activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement || !dialog.contains(activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeyDown);

    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      root.style.overflow = previousRootStyles.overflow;
      root.style.scrollbarGutter = previousRootStyles.scrollbarGutter;
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.overflow = previousBodyStyles.overflow;
      window.scrollTo(0, scrollY);
      lenisRef.current?.lenis?.scrollTo(scrollY, {
        immediate: true,
        force: true,
      });
      lenisRef.current?.start();
      root.style.scrollBehavior = previousRootStyles.scrollBehavior;
      previousPageScrollRef.current = null;
    };
  }, [applicationDialogPresent]);

  useLayoutEffect(() => {
    const rail = openingsRailRef.current;
    const pinnedSection = openingsPinRef.current;
    const listViewport = openingsListViewportRef.current;
    const listContent = openingsListContentRef.current;
    if (!rail || !pinnedSection || !listViewport || !listContent) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let measureFrame = 0;
    let disposed = false;

    const updateListPosition = () => {
      if (!desktopQuery.matches) return;

      const navHeight =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--nav-h",
          ),
        ) || 0;
      const railTop = rail.getBoundingClientRect().top + window.scrollY;
      const scrollStart = railTop - navHeight;
      const travel = openingsTravelRef.current;
      const progress =
        travel > 0
          ? Math.max(0, Math.min(1, (window.scrollY - scrollStart) / travel))
          : 0;

      listContent.style.transform =
        travel > 0
          ? `translate3d(0, ${(-travel * progress).toFixed(2)}px, 0)`
          : "";
    };

    const measureLayout = () => {
      measureFrame = 0;
      if (disposed) return;

      if (!desktopQuery.matches) {
        rail.style.height = "";
        pinnedSection.style.height = "";
        listContent.style.transform = "";
        openingsTravelRef.current = 0;
        return;
      }

      const navHeight =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--nav-h",
          ),
        ) || 0;
      const pinnedHeight = Math.max(
        1,
        Math.min(
          window.innerHeight * 0.9,
          window.innerHeight - navHeight,
        ),
      );
      pinnedSection.style.height = `${pinnedHeight}px`;

      const travel = Math.max(
        0,
        listContent.scrollHeight - listViewport.clientHeight,
      );
      openingsTravelRef.current = travel;

      // The sticky viewport plus list travel is the pin's full scroll runway.
      rail.style.height = `${pinnedHeight + travel}px`;
      updateListPosition();
    };

    const scheduleMeasure = () => {
      if (disposed || measureFrame) return;
      measureFrame = requestAnimationFrame(measureLayout);
    };

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(listViewport);
    resizeObserver.observe(listContent);

    window.addEventListener("scroll", updateListPosition, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    desktopQuery.addEventListener("change", scheduleMeasure);
    document.fonts.ready.then(scheduleMeasure);
    measureLayout();

    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateListPosition);
      window.removeEventListener("resize", scheduleMeasure);
      desktopQuery.removeEventListener("change", scheduleMeasure);
      rail.style.height = "";
      pinnedSection.style.height = "";
      listContent.style.transform = "";
      openingsTravelRef.current = 0;
    };
  }, []);

  const filteredOpenings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return OPENINGS.filter(
      (item) =>
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.qualification.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const selectedOpening =
    filteredOpenings.find((opening) => opening.id === selectedOpeningId) ??
    filteredOpenings[0] ??
    null;

  const handleOpeningSelect = (openingId: string) => {
    setSelectedOpeningId(openingId);
    const showMobileDetails = window.matchMedia(
      "(max-width: 1023px)",
    ).matches;
    if (showMobileDetails) mobileFocusTargetRef.current = "details";
    setMobileDetailOpen(showMobileDetails);
  };

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const closeMobileDetail = () => {
      if (desktopQuery.matches) setMobileDetailOpen(false);
    };

    desktopQuery.addEventListener("change", closeMobileDetail);
    return () => desktopQuery.removeEventListener("change", closeMobileDetail);
  }, []);

  const handleHeroSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("current-openings")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const errors = useMemo(() => {
    const validationErrors = getCareerApplicationErrors(form);
    if (
      resumeFile &&
      (resumeFile.size === 0 || resumeFile.size > MAX_RESUME_BYTES)
    ) {
      validationErrors.resumeName = "The PDF must be no larger than 5 MB.";
    } else if (
      resumeFile &&
      resumeFile.type !== "" &&
      resumeFile.type !== "application/pdf" &&
      resumeFile.type !== "application/octet-stream"
    ) {
      validationErrors.resumeName = "Choose a PDF file.";
    } else if (!resumeFile && form.resumeName) {
      validationErrors.resumeName = "Select the PDF file again.";
    }
    return validationErrors;
  }, [form, resumeFile]);

  const handleCloseForm = () => setDrawerOpen(false);

  const restoreApplicationFocus = () => {
    const previousFocus = previousApplicationFocusRef.current;
    if (previousFocus?.isConnected) {
      previousFocus.focus({ preventScroll: true });
    }
    previousApplicationFocusRef.current = null;
    setApplicationDialogPresent(false);
  };

  const handleOpenForm = (role: JobOpening) => {
    previousApplicationFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    previousPageScrollRef.current = window.scrollY;
    const qualificationOptions = getQualificationOptions(role);
    setActiveRole(role);
    setTouched({});
    setSubmitAttempted(false);
    setSubmissionError(null);
    setForm((prev) => ({
      ...prev,
      roleId: role.id,
      qualification: qualificationOptions.includes(prev.qualification)
        ? prev.qualification
        : "",
    }));
    setApplicationDialogPresent(true);
    setDrawerOpen(true);
  };

  const markTouched = (field: CareerApplicationField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const showError = (field: CareerApplicationField) =>
    (touched[field] || submitAttempted) && errors[field];

  const updateFormField = <Field extends CareerApplicationField,>(
    field: Field,
    value: FormValues[Field]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const renderError = (field: CareerApplicationField) => {
    const message = showError(field);
    if (!message) return null;

    return (
      <p id={`application-error-${field}`} className="mt-1.5 text-sm text-[#8D1234]">
        {message}
      </p>
    );
  };

  const focusField = (field: CareerApplicationField) => {
    const element = fieldRefs.current[field];
    if (!element) return;

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
    element.focus({ preventScroll: true });
  };

  const focusFirstError = (validationErrors: ValidationErrors) => {
    const firstError = VALIDATION_FIELDS.find(
      (field) => validationErrors[field]
    );
    if (firstError) focusField(firstError);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (submissionLockRef.current) return;

    const currentErrors = errors;
    if (Object.keys(currentErrors).length > 0) {
      focusFirstError(currentErrors);
      return;
    }

    if (!resumeFile) {
      focusField("resumeName");
      return;
    }

    submissionLockRef.current = true;
    setSubmissionError(null);
    setIsSubmitting(true);

    try {
      const applicationPayload = {
        type: "careers",
        _honey: "",
        name: form.fullName.trim(),
        phone: form.phone,
        email: form.email.trim(),
        role: activeRole.title,
        service: "",
        message: `Career application for ${activeRole.title}.`,
        application: form,
      };
      const formData = new FormData();
      for (const [key, value] of Object.entries(applicationPayload)) {
        formData.append(
          key,
          typeof value === "string" ? value : JSON.stringify(value)
        );
      }
      formData.append("resume", resumeFile);

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      let responseData: unknown;
      try {
        responseData = await response.json();
      } catch {
        throw new Error(
          "The server returned an unreadable response. Your application was not confirmed; please retry."
        );
      }

      if (
        !responseData ||
        typeof responseData !== "object"
      ) {
        throw new Error(
          "The server could not confirm your application. Please retry."
        );
      }

      if (!("success" in responseData)) {
        const message =
          "error" in responseData && typeof responseData.error === "string"
            ? responseData.error
            : "The server could not confirm your application. Please retry.";
        throw new Error(message);
      }

      if (!response.ok || responseData.success !== true) {
        const message =
          "error" in responseData && typeof responseData.error === "string"
            ? responseData.error
            : "Your application could not be submitted. Please retry.";
        throw new Error(message);
      }

      setDrawerOpen(false);
      setForm({
        roleId: OPENINGS[0].id,
        fullName: "",
        phone: "",
        email: "",
        location: "",
        qualification: "",
        experience: "",
        resumeName: "",
      });
      setTouched({});
      setSubmitAttempted(false);
      setResumeFile(null);
      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }
      setThankYouData(true);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setThankYouData(false);
      }, 3500);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Your application could not be submitted. Please retry."
      );
    } finally {
      submissionLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-careers-sans text-[#292526] selection:bg-[#7A1C1C] selection:text-white">
      {/* <section
        id="overview"
        data-tone="light"
        aria-labelledby="careers-intro-heading"
        className="scroll-mt-[var(--nav-h)] bg-white"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-12 items-center gap-x-8 gap-y-4 px-[clamp(20px,5vw,72px)] pb-5 pt-4 sm:gap-y-8 sm:pb-10 sm:pt-8 lg:gap-x-10 lg:pb-14 lg:pt-10">
          <div className="col-span-12 lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#7A1C1C]">
              <span aria-hidden="true" className="h-px w-8 bg-[#7A1C1C]" />
              CAREERS AT RANCHI SECURITY
            </p>
            <h2
              id="careers-intro-heading"
              className="mt-4 max-w-[780px] font-careers-display text-[clamp(2.9rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.045em] text-[#252323]"
            >
              A career with
              <br />
              purpose.
            </h2>
            <p className="mt-4 max-w-[540px] text-sm leading-6 text-[#595553] sm:mt-5 sm:text-base sm:leading-7">
              Join teams supporting security, skills training, facilities and
              operations across India.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="mt-5 hidden min-h-11 w-full max-w-[620px] border border-[#D1CCCA] focus-within:border-[#7A1C1C] focus-within:ring-2 focus-within:ring-[#7A1C1C]/15 sm:mt-6 lg:flex"
            >
              <label htmlFor="careers-hero-search" className="sr-only">
                Search by job title or qualification
              </label>
              <input
                id="careers-hero-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by job title or qualification..."
                className="min-w-0 flex-1 bg-white px-3 text-sm text-[#252323] placeholder:text-[#77716F] focus:outline-none sm:px-4 sm:text-base"
              />
              <button
                type="submit"
                className="min-h-11 shrink-0 border-l border-[#7A1C1C] bg-[#7A1C1C] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#641616] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C] sm:px-5"
              >
                Search
              </button>
            </form>
          </div>

          <figure className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-10">
            <div className="relative aspect-[2.8/1] overflow-hidden sm:aspect-[2.6/1] lg:aspect-[1.08/1]">
              <Image
                src="/hero/1P.jpg"
                alt="Ranchi Security team members gathered outdoors"
                fill
                priority
                sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 40vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-2 border-t border-[#D8D2D0] pt-2 text-xs text-[#706A68]">
              Ranchi Security team
            </figcaption>
          </figure>
        </div>
      </section> */}

      <div id="openings" ref={openingsRailRef} className="bg-white">
        <section
          id="current-openings"
          ref={openingsPinRef}
          aria-labelledby={
            mobileDetailOpen ? undefined : "openings-heading"
          }
          aria-label={
            mobileDetailOpen && selectedOpening
              ? `${selectedOpening.title} details`
              : undefined
          }
          className="mx-auto max-w-[1400px] scroll-mt-[calc(var(--nav-h)+1rem)] px-[clamp(20px,5vw,64px)] py-8 sm:py-6 lg:sticky lg:top-[var(--nav-h)] lg:flex lg:min-h-[min(90vh,calc(100dvh-var(--nav-h)))] lg:flex-col lg:py-[clamp(16px,2vh,32px)]"
        >
          <div
            className={`mb-5 border-b border-[#D8D2D0] pb-4 sm:mb-7 lg:mb-5 lg:shrink-0 ${
              mobileDetailOpen ? "hidden lg:block" : ""
            }`}
          >
            <h2
              id="openings-heading"
              className="font-careers-display text-4xl leading-tight tracking-[-0.025em] text-[#252323] sm:text-5xl"
            >
              Current Openings
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#595553]">
              Explore available roles and select a position to review its
              requirements.
            </p>
          </div>

          <div className="lg:hidden">
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              {!mobileDetailOpen ? (
                <motion.div
                  key="opening-results"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.18,
                    ease: "easeOut",
                  }}
                  onAnimationComplete={() => {
                    if (mobileFocusTargetRef.current === "results") {
                      mobileFocusTargetRef.current = null;
                      mobileSelectedRowRef.current?.focus({
                        preventScroll: true,
                      });
                    }
                  }}
                >
                  <form
                    onSubmit={handleHeroSearch}
                    className="mb-5 flex min-h-11 w-full border-b border-[#CFC9C7] focus-within:border-[#7A1C1C] sm:mb-6"
                  >
                    <label htmlFor="careers-openings-search" className="sr-only">
                      Search openings by job title or qualification
                    </label>
                    <input
                      id="careers-openings-search"
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search openings"
                      className="min-w-0 flex-1 bg-white px-2 text-base text-[#252323] placeholder:text-[#77716F] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 px-3 text-sm font-semibold text-[#7A1C1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7A1C1C]"
                    >
                      Search
                    </button>
                  </form>

                  <div
                    role="region"
                    aria-label="Available positions"
                    className="border-t border-[#E8E4E2]"
                  >
                    {filteredOpenings.length > 0 ? (
                      filteredOpenings.map((opening) => {
                        const isSelected =
                          selectedOpening?.id === opening.id;
                        const employer =
                          opening.employer === NOT_SPECIFIED
                            ? "Employer not specified"
                            : opening.employer;
                        const vacancies =
                          opening.vacancies === NOT_SPECIFIED
                            ? "Vacancies not specified"
                            : `${opening.vacancies} vacancies`;

                        return (
                          <button
                            key={opening.id}
                            ref={
                              isSelected ? mobileSelectedRowRef : undefined
                            }
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleOpeningSelect(opening.id)}
                            className={`block min-h-16 w-full border-b border-[#E8E4E2] border-l-2 px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7A1C1C] ${
                              isSelected
                                ? "border-l-[#7A1C1C] bg-[#7A1C1C]/[0.04]"
                                : "border-l-transparent hover:bg-[#7A1C1C]/[0.025]"
                            }`}
                          >
                            <span
                              className={`block text-sm font-semibold leading-5 ${
                                isSelected
                                  ? "text-[#7A1C1C]"
                                  : "text-[#292526]"
                              }`}
                            >
                              {opening.title}
                            </span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-2 text-xs leading-5 text-[#706A68]">
                              <span>{employer}</span>
                              <span aria-hidden="true">·</span>
                              <span>{vacancies}</span>
                            </span>
                          </button>
                        );
                      })
                    ) : (
                      <div className="border-b border-[#E8E4E2] py-5">
                        <p className="text-sm leading-6 text-[#595553]">
                          No positions match your search.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          className="mt-2 min-h-10 text-sm font-semibold text-[#7A1C1C] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
                        >
                          Clear search
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : selectedOpening ? (
                <motion.section
                  key={`opening-detail-${selectedOpening.id}`}
                  aria-labelledby={`opening-heading-mobile-${selectedOpening.id}`}
                  aria-live="polite"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: 12 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -8 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.2,
                    ease: "easeOut",
                  }}
                  onAnimationComplete={() => {
                    if (mobileFocusTargetRef.current === "details") {
                      mobileFocusTargetRef.current = null;
                      mobileDetailBackButtonRef.current?.focus({
                        preventScroll: true,
                      });
                    }
                  }}
                >
                  <button
                    ref={mobileDetailBackButtonRef}
                    type="button"
                    onClick={() => {
                      mobileFocusTargetRef.current = "results";
                      setMobileDetailOpen(false);
                    }}
                    className="min-h-11 text-sm font-semibold text-[#7A1C1C] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
                  >
                    <span aria-hidden="true">←</span> Back to results
                  </button>
                  <div className="mt-4 border-t border-[#D8D2D0] pt-5">
                    <OpeningDetails
                      opening={selectedOpening}
                      headingId={`opening-heading-mobile-${selectedOpening.id}`}
                      onApply={handleOpenForm}
                    />
                  </div>
                </motion.section>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="hidden items-stretch gap-8 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(280px,2fr)_minmax(0,3fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-8">
            <div
              ref={openingsListViewportRef}
              role="region"
              aria-label="Available positions"
              tabIndex={0}
              className="careers-openings-viewport min-h-0 border-t border-[#D8D2D0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C] lg:h-full lg:overflow-hidden"
            >
              <div ref={openingsListContentRef} className="will-change-transform">
                {filteredOpenings.length > 0 ? (
                  filteredOpenings.map((opening) => {
                    const isSelected = selectedOpening?.id === opening.id;
                    const employer =
                      opening.employer === NOT_SPECIFIED
                        ? "Employer not specified"
                        : opening.employer;
                    const vacancies =
                      opening.vacancies === NOT_SPECIFIED
                        ? "Vacancies not specified"
                        : `${opening.vacancies} vacancies`;

                    return (
                      <div
                        key={opening.id}
                        className="border-b border-[#E8E4E2] last:border-b-0"
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleOpeningSelect(opening.id)}
                          className={`block min-h-[72px] w-full border-l-2 px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7A1C1C] ${
                            isSelected
                              ? "border-l-[#7A1C1C] bg-[#7A1C1C]/5 text-[#7A1C1C]"
                              : "border-l-transparent text-[#292526] hover:bg-[#7A1C1C]/[0.03]"
                          }`}
                        >
                          <span className="block text-base font-semibold leading-5">
                            {opening.title}
                          </span>
                          <span
                            className={`mt-1 flex flex-wrap items-center gap-x-2 text-xs font-normal leading-5 sm:text-sm ${
                              isSelected
                                ? "text-[#7A1C1C]/80"
                                : "text-[#706A68]"
                            }`}
                          >
                            <span>{employer}</span>
                            <span aria-hidden="true">·</span>
                            <span>{vacancies}</span>
                          </span>
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="px-4 py-6">
                    <p className="text-sm leading-6 text-[#595553]">
                      No positions match your search.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="mt-2 min-h-10 text-sm font-semibold text-[#7A1C1C] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="hidden min-w-0 lg:block lg:h-full">
              <article
                aria-live="polite"
                aria-labelledby={
                  selectedOpening
                    ? `opening-heading-desktop-${selectedOpening.id}`
                    : undefined
                }
                className="h-full min-w-0 border-l border-[#E5E0DE] pl-7"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {selectedOpening ? (
                    <motion.div
                      key={selectedOpening.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.2,
                        ease: "easeOut",
                      }}
                      className="min-w-0"
                    >
                      <OpeningDetails
                        opening={selectedOpening}
                        headingId={`opening-heading-desktop-${selectedOpening.id}`}
                        onApply={handleOpenForm}
                      />
                    </motion.div>
                  ) : (
                    <p
                      key="no-opening"
                      className="text-base leading-7 text-[#595553]"
                    >
                      Select a position to view its details.
                    </p>
                  )}
                </AnimatePresence>
              </article>
            </div>
          </div>
        </section>
      </div>

      {/* FAQs Section */}
      <section
        aria-labelledby="careers-faq-heading"
        className="bg-[#F8F7F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-9 px-[clamp(20px,5vw,64px)] md:gap-12 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.35fr)] lg:gap-16">
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-xl"
          >
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8D1234]">
              <span aria-hidden="true" className="h-px w-8 bg-[#8D1234]/55" />
              Candidate Guide
            </p>
            <h2
              id="careers-faq-heading"
              className="mt-5 max-w-lg font-careers-display text-4xl leading-[1.08] tracking-[-0.025em] text-[#292526] sm:text-5xl lg:text-[3.5rem]"
            >
              Everything You Need to Know
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#6A6261] sm:text-lg sm:leading-8">
              Find clear guidance on role eligibility, recruitment documents,
              and what to expect as your application is reviewed.
            </p>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="border-y border-[#8D1234]/15"
          >
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const answerId = `careers-faq-answer-${idx}`;
              const questionId = `careers-faq-question-${idx}`;

              return (
                <article
                  key={faq.question}
                  className="border-b border-[#8D1234]/15 last:border-b-0"
                >
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[76px] w-full items-center gap-4 py-5 text-left sm:min-h-[84px] sm:py-6"
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-careers-display text-sm text-[#8D1234]/75"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex min-w-0 flex-1 items-center justify-between gap-4">
                        <span className="text-lg font-semibold leading-snug text-[#292526] sm:text-xl">
                          {faq.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[#8D1234] transition-transform ${
                            prefersReducedMotion ? "duration-0" : "duration-200"
                          } ${isOpen ? "rotate-180" : ""}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.24,
                          ease: "easeOut",
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-6 pl-11 pr-2 text-base leading-7 text-[#5D5554] sm:pb-7 sm:leading-8">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <AnimatePresence onExitComplete={restoreApplicationFocus}>
        {drawerOpen && (
          <motion.div
            key="application-dialog-layer"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center sm:p-4"
          >
            <div
              className="absolute inset-0 bg-[#161618]/55"
              aria-hidden="true"
            />

            <aside
              ref={applicationDialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="application-drawer-title"
              tabIndex={-1}
              className="relative z-10 flex h-[100dvh] max-h-[100dvh] w-full min-h-0 flex-col overflow-hidden bg-white sm:h-[min(92dvh,900px)] sm:max-h-[92dvh] sm:max-w-[880px] sm:border sm:border-[#D8D1CE]"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D8D1CE] px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-8 sm:py-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-[#7A1C1C] sm:text-sm">
                    Application
                  </p>
                  <h3
                    id="application-drawer-title"
                    className="mt-0.5 min-w-0 break-words font-careers-display text-lg leading-tight text-[#292526] sm:text-xl"
                  >
                    Apply for {activeRole.title}
                  </h3>
                </div>
                <button
                  ref={applicationCloseButtonRef}
                  type="button"
                  disabled={isSubmitting}
                  aria-label="Close application form"
                  onClick={handleCloseForm}
                  className="min-h-11 shrink-0 px-3 text-sm font-medium text-[#5D5554] underline underline-offset-4 transition-colors hover:text-[#7A1C1C] disabled:opacity-40"
                >
                  Close
                </button>
              </div>

              <form
                id="careers-application-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex min-h-0 flex-1 flex-col"
              >
                <div
                  data-lenis-prevent
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-4 pb-6 sm:px-8 sm:py-6"
                >
                  <div className="space-y-7">
                {submitAttempted && Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    aria-labelledby="application-error-summary-title"
                    className="border-l-4 border-[#8D1234] bg-[#8D1234]/5 p-4"
                  >
                    <h4 id="application-error-summary-title" className="font-semibold text-[#8D1234]">
                      Please review {Object.keys(errors).length}{" "}
                      {Object.keys(errors).length === 1 ? "field" : "fields"}
                    </h4>
                    <ul className="mt-2 space-y-1">
                      {VALIDATION_FIELDS.filter((field) => errors[field]).map(
                        (field) => (
                          <li key={field}>
                            <button
                              type="button"
                              onClick={() => focusField(field)}
                              className="text-left text-sm text-[#5D5554] underline decoration-[#8D1234]/35 underline-offset-2 hover:text-[#8D1234]"
                            >
                              {FIELD_LABELS[field]}: {errors[field]}
                            </button>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                {submissionError && (
                  <p
                    role="alert"
                    className="border-l-4 border-[#8D1234] bg-[#8D1234]/5 p-4 text-sm leading-relaxed text-[#8D1234]"
                  >
                    {submissionError}
                  </p>
                )}

                <section aria-labelledby="candidate-information-heading" className="space-y-4">
                  <h4 id="candidate-information-heading" className="border-b border-[#D8D1CE] pb-2 font-careers-display text-xl text-[#292526]">
                    01 — Candidate Information
                  </h4>
                {/* Full Name & Indian Mobile */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="application-fullName" className="block text-sm font-semibold text-[#292526]">
                      Full Name *
                    </label>
                    <input
                      id="application-fullName"
                      type="text"
                      value={form.fullName}
                      ref={(element) => {
                        fieldRefs.current.fullName = element ?? undefined;
                      }}
                      onBlur={() => markTouched("fullName")}
                      onChange={(e) => updateFormField("fullName", e.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("fullName"))}
                      aria-describedby={
                        showError("fullName")
                          ? "application-error-fullName"
                          : undefined
                      }
                      autoComplete="name"
                      placeholder="Candidate full name"
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("fullName")}
                  </div>

                  <div>
                    <label htmlFor="application-phone" className="block text-sm font-semibold text-[#292526]">
                      Mobile Number *
                    </label>
                    <input
                      id="application-phone"
                      type="tel"
                      inputMode="numeric"
                      value={form.phone}
                      ref={(element) => {
                        fieldRefs.current.phone = element ?? undefined;
                      }}
                      onBlur={() => markTouched("phone")}
                      onChange={(e) => updateFormField("phone", e.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("phone"))}
                      aria-describedby={
                        showError("phone") ? "application-error-phone" : undefined
                      }
                      autoComplete="tel-national"
                      placeholder="10-digit mobile number"
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("phone")}
                  </div>
                </div>

                {/* Email and Current Location */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="application-email" className="block text-sm font-semibold text-[#292526]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="application-email"
                      type="email"
                      value={form.email}
                      ref={(element) => {
                        fieldRefs.current.email = element ?? undefined;
                      }}
                      onBlur={() => markTouched("email")}
                      onChange={(e) => updateFormField("email", e.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("email"))}
                      aria-describedby={
                        showError("email") ? "application-error-email" : undefined
                      }
                      autoComplete="email"
                      placeholder="candidate@example.com"
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("email")}
                  </div>

                  <div>
                    <label htmlFor="application-location" className="block text-sm font-semibold text-[#292526]">
                      Current District / Location *
                    </label>
                    <input
                      id="application-location"
                      type="text"
                      value={form.location}
                      ref={(element) => {
                        fieldRefs.current.location = element ?? undefined;
                      }}
                      onBlur={() => markTouched("location")}
                      onChange={(e) => updateFormField("location", e.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("location"))}
                      aria-describedby={
                        showError("location")
                          ? "application-error-location"
                          : undefined
                      }
                      autoComplete="address-level2"
                      placeholder="e.g. Ranchi"
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("location")}
                  </div>
                </div>
                </section>

                <section aria-labelledby="professional-information-heading" className="space-y-4">
                  <h4 id="professional-information-heading" className="border-b border-[#D8D1CE] pb-2 font-careers-display text-xl text-[#292526]">
                    02 — Professional Information
                  </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="application-role" className="block text-sm font-semibold text-[#292526]">
                      Position Applying For *
                    </label>
                    <input
                      id="application-role"
                      type="text"
                      value={activeRole.title}
                      readOnly
                      ref={(element) => {
                        fieldRefs.current.roleId = element ?? undefined;
                      }}
                      onBlur={() => markTouched("roleId")}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("roleId"))}
                      aria-describedby={
                        showError("roleId") ? "application-error-roleId" : undefined
                      }
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] bg-[#F8F7F5] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("roleId")}
                  </div>

                  <div>
                    <label htmlFor="application-qualification" className="block text-sm font-semibold text-[#292526]">
                      Highest Qualification *
                    </label>
                    <select
                      id="application-qualification"
                      value={form.qualification}
                      ref={(element) => {
                        fieldRefs.current.qualification = element ?? undefined;
                      }}
                      onBlur={() => markTouched("qualification")}
                      onChange={(e) =>
                        updateFormField("qualification", e.target.value)
                      }
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("qualification"))}
                      aria-describedby={
                        showError("qualification")
                          ? "application-error-qualification"
                          : undefined
                      }
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] bg-white px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    >
                      <option value="">Select your highest qualification</option>
                      {getQualificationOptions(activeRole).map((qualification) => (
                        <option key={qualification} value={qualification}>
                          {qualification}
                        </option>
                      ))}
                    </select>
                    {renderError("qualification")}
                  </div>

                  <div>
                    <label htmlFor="application-experience" className="block text-sm font-semibold text-[#292526]">
                      Work Experience *
                    </label>
                    <input
                      id="application-experience"
                      type="text"
                      value={form.experience}
                      ref={(element) => {
                        fieldRefs.current.experience = element ?? undefined;
                      }}
                      onBlur={() => markTouched("experience")}
                      onChange={(e) =>
                        updateFormField("experience", e.target.value)
                      }
                      disabled={isSubmitting}
                      aria-invalid={Boolean(showError("experience"))}
                      aria-describedby={
                        showError("experience")
                          ? "application-error-experience"
                          : undefined
                      }
                      placeholder="e.g. Fresher, 2 years, or Trained"
                      className="mt-2 min-h-12 w-full border border-[#D8D1CE] px-4 py-3 text-base text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                    />
                    {renderError("experience")}
                  </div>

                  <div>
                    <label htmlFor="application-resume" className="block text-sm font-semibold text-[#292526]">
                      Resume Upload (PDF) *
                    </label>
                    <div
                      ref={(element) => {
                        fieldRefs.current.resumeName = element ?? undefined;
                      }}
                      tabIndex={-1}
                    >
                      <input
                        id="application-resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        ref={resumeInputRef}
                        onBlur={() => markTouched("resumeName")}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) {
                            setResumeFile(file);
                            updateFormField("resumeName", file.name);
                            markTouched("resumeName");
                          }
                        }}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(showError("resumeName"))}
                        aria-describedby={
                          showError("resumeName")
                            ? "application-error-resumeName"
                            : undefined
                        }
                        className="mt-2 block min-h-12 w-full border border-[#D8D1CE] bg-white px-3 py-2 text-sm text-[#292526] file:mr-4 file:min-h-8 file:border-0 file:bg-[#F1EFED] file:px-3 file:font-medium file:text-[#292526] focus:border-[#8D1234] focus:outline-none focus:ring-2 focus:ring-[#8D1234]/15 disabled:bg-[#F8F7F5]"
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-[#6A6261]">
                      PDF only, up to 5 MB.
                    </p>
                    {renderError("resumeName")}
                  </div>
                </div>
                </section>

                  </div>
                </div>
                <div className="shrink-0 border-t border-[#D8D1CE] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-4">
                  <p className="mb-2 text-sm font-semibold text-[#292526]">
                    03 — Submit
                  </p>
                  <button
                    type="submit"
                    form="careers-application-form"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="flex min-h-12 w-full items-center justify-center bg-[#7A1C1C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#641616] disabled:cursor-wait disabled:opacity-70"
                  >
                    {isSubmitting
                      ? "Submitting Application..."
                      : "Submit Application"}
                  </button>
                </div>
              </form>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {thankYouData && (
          <motion.p
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.35,
                ease: "easeOut",
              }}
              className="fixed inset-x-4 bottom-5 z-[80] mx-auto max-w-lg border border-white/70 bg-white/90 px-5 py-4 text-center text-[#292526] shadow-[0_8px_32px_rgba(41,37,38,0.12)] backdrop-blur-md sm:bottom-8"
            >
              <span className="block font-careers-display text-lg leading-6 text-[#7A1C1C]">
                Thank You for Choosing Ranchi Security
              </span>
              <span className="mt-1 block text-sm leading-6">
                Your application has been received successfully. We appreciate
                your interest in joining our team. Our recruitment team will
                review your details and contact you if your profile matches our
                requirements.
              </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}