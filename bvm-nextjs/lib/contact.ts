/** Contact form types, validation, and client submit helper */

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  services: string[];
  budget: string;
  nda: boolean;
};

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload | "form", string>
>;

export type ContactApiResponse = {
  ok: boolean;
  message: string;
  errors?: ContactFieldErrors;
};

export const SERVICE_OPTIONS = [
  { value: "Custom Software", label: "Custom Software" },
  { value: "ERP Development", label: "ERP System" },
  { value: "CRM System", label: "CRM System" },
  { value: "Mobile App", label: "Mobile App" },
  { value: "AI & Automation", label: "AI Automation" },
  { value: "Web Platform", label: "Web Platform" },
] as const;

export const BUDGET_OPTIONS = [
  { value: "$15k-$30k", label: "$15k – $30k" },
  { value: "$30k-$60k", label: "$30k – $60k" },
  { value: "$60k-$100k", label: "$60k – $100k" },
  { value: "$100k+", label: "$100k+" },
] as const;

export function validateContactPayload(
  data: Partial<ContactPayload>
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const phone = (data.phone || "").trim();
  const message = (data.message || "").trim();
  const services = data.services || [];

  if (!name) errors.name = "Full name is required.";
  else if (name.length < 2) errors.name = "Please enter your full name.";

  if (!email) errors.email = "Business email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!phone) errors.phone = "Phone / WhatsApp is required.";
  else if (phone.replace(/\D/g, "").length < 8) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!message) errors.message = "Project details are required.";
  else if (message.length < 20) {
    errors.message = "Please share a bit more detail (at least 20 characters).";
  }

  if (!services.length) {
    errors.services = "Select at least one service.";
  }

  if (!data.budget) {
    errors.budget = "Select an estimated budget.";
  }

  return errors;
}

export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactApiResponse> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let data: ContactApiResponse;
  try {
    data = (await res.json()) as ContactApiResponse;
  } catch {
    return {
      ok: false,
      message: "Unexpected server response. Please try again.",
    };
  }

  if (!res.ok && !data.message) {
    return {
      ok: false,
      message: "Submission failed. Please try again.",
      errors: data.errors,
    };
  }
  return data;
}
