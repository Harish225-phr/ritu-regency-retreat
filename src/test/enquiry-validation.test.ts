import { describe, expect, it } from "vitest";

import { createEnquirySchema } from "@/lib/enquiry-validation";

const validEnquiry = {
  fullName: "Aarav Sharma",
  mobileNumber: "+91 62304 30627",
  emailAddress: "",
  checkIn: "2026-12-07",
  checkOut: "2026-12-08",
  adults: 2,
  children: 0,
  preferredRoom: "Any Available Room" as const,
  additionalMessage: "",
};

describe("booking enquiry validation", () => {
  it("accepts today's check-in date and a later check-out date", () => {
    expect(createEnquirySchema("2026-12-07").safeParse(validEnquiry).success).toBe(true);
  });

  it("rejects a check-in date earlier than today", () => {
    const result = createEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      checkIn: "2026-12-06",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "checkIn")).toBe(true);
    }
  });

  it("rejects check-out on the same day as check-in", () => {
    const result = createEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      checkOut: "2026-12-07",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "checkOut")).toBe(true);
    }
  });

  it("rejects a mobile number outside the Indian mobile format", () => {
    const result = createEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      mobileNumber: "12345",
    });

    expect(result.success).toBe(false);
  });
});
