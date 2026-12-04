import { z } from "zod";
import {
  NOT_SPECIFIED,
  OPENINGS,
  type JobOpening,
} from "@/src/data/careerOpenings";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const EDUCATION_LEVELS = [
  { value: "Basic Literacy", level: 0 },
  { value: "Matric (10th)", level: 1 },
  { value: "Intermediate (10+2)", level: 2 },
  { value: "Graduation", level: 3 },
  { value: "Post-Graduation", level: 4 },
] as const;

const qualificationRank = new Map<string, number>(
  EDUCATION_LEVELS.map(({ value, level }) => [value, level])
);

export function getQualificationOptions(role: JobOpening): string[] {
  if (role.qualification === NOT_SPECIFIED) {
    return EDUCATION_LEVELS.map(({ value }) => value);
  }

  if (role.qualification.includes("Tour and Travels")) {
    return [role.qualification];
  }

  const minimumLevel = role.qualification.includes("Graduation")
    ? 3
    : role.qualification.includes("Intermediate")
      ? 2
      : role.qualification.includes("Matric")
        ? 1
        : 0;

  return EDUCATION_LEVELS.filter(({ level }) => level >= minimumLevel).map(
    ({ value }) => value
  );
}

function getExperienceYears(value: string): number | null {
  const match = value
    .trim()
    .match(/^(\d{1,2}(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)$/i);
  return match ? Number(match[1]) : null;
}

function validateExperience(value: string, role: JobOpening): string | null {
  const normalized = value.trim();
  const years = getExperienceYears(normalized);

  if (/^trained$/i.test(role.experience)) {
    return /^trained$/i.test(normalized)
      ? null
      : "This opening requires candidates to be trained.";
  }

  if (/fresher/i.test(role.experience) && /^fresher$/i.test(normalized)) {
    return null;
  }

  if (
    role.experience === NOT_SPECIFIED ||
    !/\d/.test(role.experience) && !/fresher/i.test(role.experience)
  ) {
    return null;
  }

  const minimumYears = role.experience.match(/(\d{1,2})\+?\s*Years?/i);
  if (minimumYears) {
    const minimum = Number(minimumYears[1]);
    return years !== null && years >= minimum
      ? null
      : `Enter at least ${minimum} year${minimum === 1 ? "" : "s"} of relevant experience.`;
  }

  if (years !== null && years >= 1) return null;
  return "Enter relevant experience as completed years (for example, 1 year) or Fresher where accepted.";
}

const CareerApplicationShape = z
  .object({
    roleId: z.string().min(1, "Select a valid opening."),
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name (at least 2 characters).")
      .max(80, "Name must be 80 characters or fewer.")
      .regex(
        /^[\p{L}\p{M}][\p{L}\p{M} '-]*$/u,
        "Use letters, spaces, hyphens, or apostrophes only."
      ),
    phone: z
      .string()
      .regex(
        /^[6-9]\d{9}$/,
        "Enter a 10-digit Indian mobile number starting with 6–9."
      ),
    email: z
      .string()
      .trim()
      .max(254, "Email must be 254 characters or fewer.")
      .refine(
        (value) => value === "" || z.email().safeParse(value).success,
        "Enter a valid email address."
      ),
    location: z
      .string()
      .trim()
      .min(2, "Enter your current district or location.")
      .max(80, "Location must be 80 characters or fewer.")
      .regex(
        /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u,
        "Enter a valid district or location."
      ),
    qualification: z.string().min(1, "Select your highest qualification."),
    experience: z
      .string()
      .trim()
      .min(1, "Enter your work experience.")
      .max(100, "Experience must be 100 characters or fewer."),
    resumeName: z
      .string()
      .trim()
      .min(1, "Upload your resume as a PDF.")
      .max(255, "Resume filename is too long.")
      .refine(
        (value) => value.toLowerCase().endsWith(".pdf"),
        "Only PDF resumes are accepted."
      ),
  })
  .strict();

export type CareerApplicationInput = z.input<typeof CareerApplicationShape>;
export type CareerApplicationField = keyof CareerApplicationInput;
export type CareerApplicationErrors = Partial<
  Record<CareerApplicationField, string>
>;

export const CareerApplicationSchema = CareerApplicationShape.superRefine(
  (application, context) => {
    const role = OPENINGS.find((opening) => opening.id === application.roleId);
    if (!role) {
      context.addIssue({
        code: "custom",
        path: ["roleId"],
        message: "Select a valid opening.",
      });
      return;
    }

    const allowedQualifications = getQualificationOptions(role);
    if (!allowedQualifications.includes(application.qualification)) {
      context.addIssue({
        code: "custom",
        path: ["qualification"],
        message: `Choose a qualification that meets this opening's requirement: ${role.qualification}.`,
      });
    } else {
      const selectedLevel = qualificationRank.get(application.qualification);
      const requiredLevel = role.qualification.includes("Graduation")
        ? 3
        : role.qualification.includes("Intermediate")
          ? 2
          : role.qualification.includes("Matric")
            ? 1
            : 0;
      if (selectedLevel !== undefined && selectedLevel < requiredLevel) {
        context.addIssue({
          code: "custom",
          path: ["qualification"],
          message: `This opening requires ${role.qualification}.`,
        });
      }
    }

    const experienceError = validateExperience(application.experience, role);
    if (experienceError) {
      context.addIssue({
        code: "custom",
        path: ["experience"],
        message: experienceError,
      });
    }
  }
);

export function getCareerApplicationErrors(
  application: CareerApplicationInput
): CareerApplicationErrors {
  const result = CareerApplicationSchema.safeParse(application);
  if (result.success) return {};

  const errors: CareerApplicationErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      field in CareerApplicationShape.shape &&
      !errors[field as CareerApplicationField]
    ) {
      errors[field as CareerApplicationField] = issue.message;
    }
  }
  return errors;
}
