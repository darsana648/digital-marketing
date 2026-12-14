import { site, whatsappUrl } from "@/lib/site";

export const ContactLines = () => (
  <div className="contact-lines">
    <a href={site.phone.href}><small>Call</small><b>{site.phone.label}</b></a>
    <a href={whatsappUrl} target="_blank" rel="noopener"><small>WhatsApp</small><b>Chat now</b></a>
    <a href={`mailto:${site.email}`}><small>Email</small><b>{site.email}</b></a>
  </div>
);
