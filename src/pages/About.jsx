import Icon from "../components/Icon";
import ContactCard from "../components/ContactCard";
import ContactForm from "../components/ContactForm";
import SectionHeading from "../components/SectionHeading";
import { SkillStat } from "../components/SkillCard";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { aboutSkills } from "../data/skills";
import { site } from "../data/site";
import profile from "../assets/images/profile.webp";

export default function About() {
  useDocumentTitle(`About & Contact — ${site.name}`);

  return (
    <>
      {/* About & technical stack */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-4">
            <div className="rounded-xl bg-surface-container border border-secondary p-gutter-md">
              <img
                src={profile}
                alt={`${site.name} portrait`}
                width="900"
                height="1125"
                className="w-full aspect-square object-cover object-top rounded-lg"
              />
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8 flex flex-col gap-gutter-md">
            <SectionHeading as="h1" large eyebrow="About Me" title="Crafting fast, dependable web experiences." />
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              I&rsquo;m {site.name}, a {site.role} based in {site.location}. My goal is to build websites that
              don&rsquo;t just work—they feel great to use, combining semantic frontend engineering with scalable
              backend architecture.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-sm">
              {aboutSkills.map((skill, i) => (
                <SkillStat key={skill.name} skill={skill} delay={i * 40} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-outline-variant bg-surface-container/40 py-section scroll-mt-20">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <SectionHeading
            eyebrow="Let's Talk"
            title="Get In Touch"
            intro="Have something in mind? Send a message or reach out directly."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <ContactForm />

            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <ContactCard icon="call" title="Phone" detail={site.phoneDisplay} href={site.phoneHref} tabular />
              <ContactCard icon="mail" title="E-mail" detail={site.email} href={`mailto:${site.email}`} />
              <ContactCard icon="chat" title="WhatsApp" detail="Chat directly with Jude" href={site.whatsapp} external />
              <ContactCard icon="location_on" title="Location" detail={site.location} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
