import { z } from "zod";

/**
 * Validation schemas shared by the client forms and the API routes.
 *
 * The same schema runs in both places: react-hook-form uses it for field-level
 * feedback, and the route handler re-validates because client validation is a
 * convenience, never a control.
 */

const phoneRegex = /^[+()\d\s-]{7,20}$/;

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120, "Name is too long.");

const email = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .email("Enter a valid email address.")
  .max(200);

const phone = z
  .string()
  .trim()
  .regex(phoneRegex, "Enter a valid phone number.")
  .max(20);

/** Honeypot: a field hidden from users. Any value means a bot filled the form. */
const honeypot = z.string().max(0, "Submission rejected.").optional().or(z.literal(""));

export const projectTypes = [
  "Building construction",
  "Roads and highways",
  "Bridges and civil structures",
  "Hydropower and energy",
  "Industrial construction",
  "Water and urban infrastructure",
  "Engineering and design coordination",
  "Project management",
  "Maintenance and rehabilitation",
  "Other / not yet defined",
] as const;

export const budgetRanges = [
  "Under NPR 50 million",
  "NPR 50 – 250 million",
  "NPR 250 – 500 million",
  "NPR 500 million – 1 billion",
  "Above NPR 1 billion",
  "Not yet determined",
] as const;

export const startWindows = [
  "Within 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "More than 12 months",
  "Not yet determined",
] as const;

export const contactPreferences = ["Email", "Phone", "Either"] as const;

export const requiredServices = [
  "Full EPC delivery",
  "Construction only",
  "Engineering and design coordination",
  "Project management",
  "Procurement",
  "Maintenance and rehabilitation",
  "Advice — not yet scoped",
] as const;

/** Server-side upload constraints. Mirrored in the client input `accept`. */
export const ALLOWED_UPLOAD_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/zip",
  "application/x-zip-compressed",
] as const;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const projectInquirySchema = z.object({
  name,
  organisation: z.string().trim().min(2, "Organisation is required.").max(160),
  jobTitle: z.string().trim().max(120).optional().or(z.literal("")),
  email,
  phone,
  projectType: z.enum(projectTypes, {
    errorMap: () => ({ message: "Select a project type." }),
  }),
  projectLocation: z.string().trim().min(2, "Project location is required.").max(160),
  budgetRange: z.enum(budgetRanges, {
    errorMap: () => ({ message: "Select an estimated budget range." }),
  }),
  expectedStart: z.enum(startWindows, {
    errorMap: () => ({ message: "Select an expected start window." }),
  }),
  requiredService: z.enum(requiredServices, {
    errorMap: () => ({ message: "Select the service you need." }),
  }),
  description: z
    .string()
    .trim()
    .min(30, "Please describe the project in at least 30 characters.")
    .max(4000, "Please keep the description under 4,000 characters."),
  contactPreference: z.enum(contactPreferences),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you consent to us storing and using these details to respond.",
    }),
  }),
  company_website: honeypot,
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;

export const generalInquirySchema = z.object({
  name,
  email,
  phone: phone.optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject is required.").max(160),
  message: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters.")
    .max(2500, "Please keep the message under 2,500 characters."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you consent to being contacted." }),
  }),
  company_website: honeypot,
});

export type GeneralInquiryInput = z.infer<typeof generalInquirySchema>;

export const supplierSchema = z.object({
  companyName: z.string().trim().min(2, "Company name is required.").max(160),
  contactName: name,
  email,
  phone,
  registrationNumber: z.string().trim().max(80).optional().or(z.literal("")),
  categories: z
    .array(z.string())
    .min(1, "Select at least one supply category."),
  capability: z
    .string()
    .trim()
    .min(30, "Describe your capability in at least 30 characters.")
    .max(2500),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you consent to prequalification processing." }),
  }),
  company_website: honeypot,
});

export type SupplierInput = z.infer<typeof supplierSchema>;

export const careerApplicationSchema = z.object({
  name,
  email,
  phone,
  position: z.string().trim().min(2, "Select or enter the position.").max(160),
  experienceYears: z
    .string()
    .trim()
    .min(1, "Please indicate your years of experience.")
    .max(10),
  qualification: z.string().trim().min(2, "Highest qualification is required.").max(160),
  message: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters.")
    .max(2500),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you consent to us processing your application data.",
    }),
  }),
  company_website: honeypot,
});

export type CareerApplicationInput = z.infer<typeof careerApplicationSchema>;

export const supplierCategories = [
  "Aggregates and quarry products",
  "Cement and concrete",
  "Reinforcement and structural steel",
  "Bitumen and asphalt",
  "Plant hire",
  "Formwork and scaffolding",
  "Electrical and MEP subcontract",
  "Earthworks subcontract",
  "Testing and laboratory services",
  "Transport and logistics",
  "Safety equipment and PPE",
  "Other",
] as const;
