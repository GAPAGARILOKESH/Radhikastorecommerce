import { EnquiryPayload, EnquiryResponse } from "@/types";

/**
 * Frontend API service layer.
 * Separates UI components from mock/backend data transport so real CRM/ERP
 * endpoints can replace /api/enquiry seamlessly.
 */
export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquiryResponse> {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as EnquiryResponse;

  if (!response.ok) {
    throw new Error(data.message || "Unable to submit enquiry.");
  }

  return data;
}
