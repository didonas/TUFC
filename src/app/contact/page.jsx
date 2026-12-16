import {
  ContactDeskList,
  ContactInfoExplorer,
} from "@/components/contact/ContactDeskList";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { CONTACT_DATA } from "@/data/contact";

export const metadata = {
  title: "Contact Us",
  description:
    "Role-based club desks for Sponsorship, Membership, Players, and Volunteers, plus Chennai Grassroots Complex matchday and trial protocols at United Thamizhagam FC.",
};

export default function ContactPage() {
  const { hero, desks, groundOps, volunteers } = CONTACT_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
            {/* 01 / ROLE-BASED DESKS & DISPATCH FORM */}
            <section
              id="contact-channels"
              className="scroll-mt-24 pt-10 pb-8 sm:pt-14 sm:pb-10"
              aria-label="Contact Desks and Form"
            >
              <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
                <div className="grid grid-cols-1 items-start gap-8 rounded-[6px] bg-section p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7">
                    <ContactDeskList desks={desks} />
                  </div>

                  <div className="lg:col-span-5">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </section>

            {/* 02 / GROUND INFO & VOLUNTEER ROLES */}
            <ContactInfoExplorer groundOps={groundOps} volunteers={volunteers} />
          </div>
        }
      />
    </main>
  );
}
