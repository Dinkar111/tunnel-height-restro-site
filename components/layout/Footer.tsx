import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/layout/BrandMark";
import { footerLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer id="contact" className="bg-brand text-white">
      <Container className="flex flex-col items-center py-16 text-center">
        <BrandMark tone="light" size={72} />

        <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-lg">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/90 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-sm text-white/85">
          <span>{site.contact.address}</span>
          <a
            href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
            className="transition-colors hover:text-accent"
          >
            {site.contact.phone}
          </a>
        </div>
      </Container>
    </footer>
  );
}
