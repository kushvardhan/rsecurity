import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import {
  CareerApplicationSchema,
  MAX_RESUME_BYTES,
  type CareerApplicationInput,
} from "@/src/lib/careerApplication";
import { OPENINGS } from "@/src/data/careerOpenings";

// Simple in-memory rate limiting using IPs
// For production in serverless environments, Redis/Upstash is better
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMITCount = 5; // max 5 requests
const RATE_LIMIT_WINDOW = 60 * 1000; // per minute

const ContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(10, "Valid phone is required"),
  email: z.string().email("Valid email is required").optional().or(z.literal("")),
  service: z.string().optional().or(z.literal("")),
  role: z.string().optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters"),
  _honey: z.string().max(1000).default(""),
  type: z.enum(["cta", "careers"]).default("cta"),
  application: CareerApplicationSchema.optional(),
});

export async function POST(req: Request) {
  try {
    // 1. Rate limiting based on IP (or x-forwarded-for)
    const ip = req.headers.get("x-forwarded-for") || "unknown-ip";
    const now = Date.now();
    const rateData = rateLimitMap.get(ip) || { count: 0, lastReset: now };
    if (now - rateData.lastReset > RATE_LIMIT_WINDOW) {
      rateData.count = 1;
      rateData.lastReset = now;
    } else {
      rateData.count++;
    }
    rateLimitMap.set(ip, rateData);

    if (rateData.count > RATE_LIMITCount) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // 2. Parse request
    const contentType = req.headers.get("content-type") ?? "";
    let body: unknown;
    let resumeFile: File | null = null;
    if (contentType.includes("multipart/form-data")) {
      const contentLength = Number(req.headers.get("content-length"));
      if (
        Number.isFinite(contentLength) &&
        contentLength > MAX_RESUME_BYTES + 64 * 1024
      ) {
        return NextResponse.json(
          { error: "The resume must be no larger than 5 MB." },
          { status: 413 }
        );
      }

      const formData = await req.formData();
      const applicationData = formData.get("application");
      if (typeof applicationData !== "string") {
        return NextResponse.json(
          { error: "Application details are missing or invalid." },
          { status: 400 }
        );
      }

      const fields: Record<string, unknown> = {};
      for (const key of [
        "type",
        "_honey",
        "name",
        "phone",
        "email",
        "role",
        "service",
        "message",
      ]) {
        const value = formData.get(key);
        if (value !== null) fields[key] = value;
      }

      try {
        fields.application = JSON.parse(applicationData);
      } catch {
        return NextResponse.json(
          { error: "Application details are missing or invalid." },
          { status: 400 }
        );
      }

      const uploadedResume = formData.get("resume");
      if (uploadedResume !== null && typeof uploadedResume !== "string") {
        resumeFile = uploadedResume;
      }
      body = fields;
    } else {
      body = await req.json();
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid form data." },
        { status: 400 }
      );
    }

    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data.", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const {
      name,
      phone,
      email,
      service,
      role,
      message,
      _honey,
      type,
      application,
    } = parsed.data;

    // 3. Honeypot check
    if (_honey) {
      if (type === "careers") {
        return NextResponse.json(
          { error: "Your application could not be verified. Please retry." },
          { status: 400 }
        );
      }

      // Return 200 to trick the bot
      return NextResponse.json({ success: true, message: "Submitted successfully" });
    }

    const opening =
      type === "careers"
        ? OPENINGS.find((item) => item.id === application?.roleId)
        : undefined;
    if (
      type === "careers" &&
      (!application ||
        !opening ||
        name.trim() !== application.fullName.trim() ||
        phone !== application.phone ||
        email !== application.email ||
        role !== opening.title)
    ) {
      return NextResponse.json(
        { error: "Application details are inconsistent. Please review and retry." },
        { status: 400 }
      );
    }

    let resumeContentType: string | undefined;
    if (type === "careers" && application) {
      if (application.resumeName && !resumeFile) {
        return NextResponse.json(
          {
            error:
              "Your selected resume was not attached. Please reselect it and retry.",
          },
          { status: 400 }
        );
      }

      if (resumeFile) {
        const extension = resumeFile.name.toLowerCase().split(".").pop();
        const expectedType =
          extension === "pdf" ? "application/pdf" : undefined;
        const header = new Uint8Array(
          await resumeFile.slice(0, 8).arrayBuffer()
        );
        const headerText = String.fromCharCode(...header);
        const hasMatchingSignature = headerText.startsWith("%PDF-");
        if (
          !expectedType ||
          resumeFile.size === 0 ||
          resumeFile.size > MAX_RESUME_BYTES ||
          !hasMatchingSignature ||
          application.resumeName !== resumeFile.name ||
          (resumeFile.type !== "" &&
            resumeFile.type !== expectedType &&
            resumeFile.type !== "application/octet-stream")
        ) {
          return NextResponse.json(
            {
              error:
                "The resume must be a non-empty PDF file no larger than 5 MB.",
            },
            { status: 400 }
          );
        }
        resumeContentType = expectedType;
      }
    } else if (resumeFile) {
      return NextResponse.json(
        { error: "Resume attachments are only accepted with career applications." },
        { status: 400 }
      );
    }

    // 4. Send email via Nodemailer
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;

    if (!user || !pass || !host) {
      console.error("Contact form submission unavailable: mail configuration is missing.");
      return NextResponse.json(
        {
          error:
            "Form submissions are temporarily unavailable. Your details were not submitted; please try again later.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port: Number(port) || 587,
      secure: Number(port) === 465,
      auth: { user, pass }
    });

    const subject = type === "careers" 
      ? `New Job Application: ${name} - ${role || "General"}` 
      : `New Service Inquiry: ${name} - ${service || "General"}`;

    const applicationDetails =
      type === "careers" && application && opening
        ? formatApplicationDetails(application, opening.employer)
        : "";

    const text = `
You have received a new submission from rsecurity.in (${type === "careers" ? "Careers Form" : "Contact/CTA Form"}):

Name: ${name}
Phone: ${phone}
${email ? `Email: ${email}\n` : ""}
${type === "careers" ? `Role Applied For: ${role}` : `Service of Interest: ${service}`}

${applicationDetails}

${type === "careers" ? "" : `Message:\n${message}`}
    `.trim();

    const attachments =
      resumeFile && resumeContentType
        ? [
            {
              filename: resumeFile.name.replace(/[\/\\\u0000-\u001f\u007f]/g, "_"),
              content: Buffer.from(await resumeFile.arrayBuffer()),
              contentType: resumeContentType,
            },
          ]
        : undefined;

    await transporter.sendMail({
      from: `"Ranchi Security Website" <${user}>`,
      to: "security.rsp@gmail.com",
      replyTo: email || undefined,
      subject,
      text,
      attachments,
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("Error processing form:", err);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again later." },
      { status: 500 }
    );
  }
}

function formatApplicationDetails(
  application: CareerApplicationInput,
  employer: string
): string {
  return [
    `Company: ${employer}`,
    `Current district / location: ${application.location}`,
    `Highest qualification: ${application.qualification}`,
    `Work experience: ${application.experience}`,
    `Resume filename: ${application.resumeName}`,
  ].join("\n");
}
