import { site } from "./site";

export type EnquiryKind = keyof typeof site.forms;

/** Sends the form to its endpoint, or opens WhatsApp with the enquiry filled in when no endpoint is set (lib/site.ts). */
export async function sendEnquiry(kind: EnquiryKind, form: HTMLFormElement) {
  const data: Record<string, string> = {};
  for (const [name, value] of new FormData(form)) {
    if (name === "consent") continue;
    data[name] = data[name] ? `${data[name]}, ${value}` : String(value); // several ticked services become one line
  }
  data.form = kind === "course" ? "Course enquiry" : "Work enquiry";

  const { endpoint, accessKey } = site.forms[kind];
  if (!endpoint) {
    const text = Object.entries(data)
      .filter(([, value]) => value)
      .map(([name, value]) => `${name[0].toUpperCase()}${name.slice(1)}: ${value}`)
      .join("\n");
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    return;
  }
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, page: window.location.href, submittedAt: new Date().toISOString(), ...(accessKey && { access_key: accessKey }) }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}
