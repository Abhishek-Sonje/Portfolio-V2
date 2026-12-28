import { PROFILE } from "@/lib/data";
import { CopyEmail } from "./copy-email";
import { Monogram } from "./monogram";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-10 pb-5"
    >
      <div>
        <h2
          id="contact-heading"
          className="text-xl font-semibold tracking-tight"
        >
          {PROFILE.contactHeading}
        </h2>
        <div className="mt-2 flex flex-wrap items-center gap-1 text-sm">
          <a
            href={"mailto:" + PROFILE.email}
            className="text-link hover:underline"
          >
            {PROFILE.email}
          </a>
          <CopyEmail email={PROFILE.email} />
        </div>
      </div>
      <Monogram />
    </section>
  );
}
