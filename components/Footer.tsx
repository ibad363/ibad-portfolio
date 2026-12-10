import Link from "next/link";
import { RESUME_DATA } from "../app/data/resume-data";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#EDEAE8]/[0.08] bg-[#0C0A0A]">
      <div className="px-[1.5rem] lg:px-[3rem] py-[1.5rem] flex flex-col sm:flex-row items-center justify-between gap-[1rem] mx-auto max-w-[76rem]">

        {/* Brand + Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-[0.5rem] sm:gap-[1.25rem]">
          <Link href="/" className="text-[1rem] font-semibold text-[#EDEAE8]">
            Ibad<span className="text-[#F26446]">.</span>
          </Link>
          <span className="hidden sm:block w-[0.0625rem] h-[1rem] bg-[#EDEAE8]/[0.12]" />
          <p className="text-[0.8125rem] text-[#8C746E]">
            © {year} {RESUME_DATA.name}
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-[0.5rem]">
          {RESUME_DATA.contact.social.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="flex items-center justify-center w-[2.25rem] h-[2.25rem] rounded-[0.5rem]
                surface-chip text-[#8C746E] hover:text-[#EDEAE8] hover:border-[#EDEAE8]/[0.2]
                transition-colors duration-150"
            >
              <social.icon className="h-[0.9375rem] w-[0.9375rem]" />
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};

export default Footer;
