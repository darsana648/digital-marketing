import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

const social: { label: string; icon: IconName; href: string }[] = [
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/smec.technologies/" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/smec-technologies-co-in/" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@SMECTechnologies" },
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/smectechnologies.co.in" },
  { label: "X (Twitter)", icon: "x", href: "https://x.com/smec_tech" },
];

const columns = [
  { id: "footer-academy", title: "Academy", links: [["/about", "About"], ["/course", "Course"], ["/placements", "Placements"], ["/blog", "Blog"]] },
  { id: "footer-business", title: "Business", links: [["/services", "Services"], ["/services#enquire", "Work enquiry"]] },
];

export const Footer = () => (
  <footer className="footer">
    <div className="container footer__top">
      <div className="footer__brand">
        <Logo className="footer__logo" />
        <p>Digital marketing training with AI, from a team that runs real campaigns every day.</p>
        <div className="footer__social" role="group" aria-label="SMEC Technologies on social media">
          {social.map(({ label, icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener" aria-label={label}><Icon name={icon} /></a>
          ))}
        </div>
      </div>
      {columns.map(({ id, title, links }) => (
        <nav className="footer__col" aria-labelledby={id} key={id}>
          <h4 id={id}>{title}</h4>
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      ))}
      <div className="footer__col">
        <h4>Contact</h4>
        <a href={site.phone.href}>{site.phone.label}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>{site.address}</span>
      </div>
    </div>
    <div className="container footer__bottom">
      <span>© {new Date().getFullYear()} SMEC Technologies</span>
      {/* TODO: link these once the Privacy and Terms pages exist */}
      <nav className="footer__legal" aria-label="Legal"><a href="#">Privacy</a><a href="#">Terms</a></nav>
      <a href="#top" className="footer__totop">Back to top ↑</a>
    </div>
  </footer>
);
