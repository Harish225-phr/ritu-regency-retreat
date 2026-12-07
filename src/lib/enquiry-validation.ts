import { z } from "zod";

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function localDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isIndianMobileNumber(value: string) {
  const compact = value.replace(/[\s()-]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(compact);
}

export function createEnquirySchema(today = localDateString(new Date())) {
  return z
    .object({
      fullName: z
        .string()
        .trim()
        .min(2, "Enter your full name.")
        .max(100, "Name must be 100 characters or fewer."),
      mobileNumber: z
        .string()
        .trim()
        .min(1, "Enter your mobile number.")
        .max(20, "Enter a valid mobile number.")
        .refine(isIndianMobileNumber, "Enter a valid Indian mobile number."),
      emailAddress: z.union([
        z.literal(""),
        z
          .string()
          .trim()
          .max(254, "Email must be 254 characters or fewer.")
          .email("Enter a valid email address."),
      ]),
      checkIn: z
        .string()
        .min(1, "Choose a check-in date.")
        .refine(isCalendarDate, "Choose a valid check-in date."),
      checkOut: z
        .string()
        .min(1, "Choose a check-out date.")
        .refine(isCalendarDate, "Choose a valid check-out date."),
      adults: z.number().int("Enter a whole number.").min(1, "At least one adult is required."),
      children: z.number().int("Enter a whole number.").min(0, "Children cannot be negative."),
      preferredRoom: z.enum([
        "Executive Grand Non-AC",
        "Deluxe Vista Balcony",
        "Super Deluxe Silent Balcony Hill View",
        "Any Available Room",
      ]),
      additionalMessage: z.string().trim().max(500, "Message must be 500 characters or fewer."),
    })
    .superRefine((details, context) => {
      if (isCalendarDate(details.checkIn) && details.checkIn < today) {
        context.addIssue({
          code: "custom",
          message: "Check-in cannot be earlier than today.",
          path: ["checkIn"],
        });
      }

      if (
        isCalendarDate(details.checkIn) &&
        isCalendarDate(details.checkOut) &&
        details.checkOut <= details.checkIn
      ) {
        context.addIssue({
          code: "custom",
          message: "Check-out must be later than check-in.",
          path: ["checkOut"],
        });
      }
    });
}

export type EnquiryDetails = z.infer<ReturnType<typeof createEnquirySchema>>;
