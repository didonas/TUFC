import { ContactForm } from "@/components/contact/ContactForm";
import { MembershipPricingSection } from "@/components/contact/MembershipPricingTable";
import { MembershipFaqSection } from "@/components/join/MembershipFaqSection";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";

export const metadata = {
  title: "Join the Club",
  description:
    "Four provisional membership tiers (Fan, Super Fan, Member, Super Member), rights comparison, FAQs, and supporter sign-up ahead of gateway activation.",
};

const QUICK_STEPS = [
  { num: "01", title: "Pick a Tier", detail: "Select Fan (Free) to Super Member (₹50,000/yr) above." },
  { num: "02", title: "Log Interest (₹0)", detail: "Clicking Register pre-fills your details with zero billing." },
  { num: "03", title: "Gateway Launch", detail: "Pay & verify ballot access only once club banking goes live." },
];

export default function JoinPage() {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="membership"
            description="Four provisional fan-ownership tiers — pick your tier and register interest with zero upfront payment."
            bullets={[
              "Fan (Free) to Super Member (₹50,000/yr)",
              "Provisional draft policy • Intent only",
              "Zero online charging before gateway launch",
            ]}
          />
        }
        secondSection={
          <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
            <MembershipPricingSection />

            {/* 02 / SUPPORTER REGISTRATION */}
            <section
              id="join-registration"
              className="scroll-mt-24 py-8 text-heading sm:py-12"
              aria-label="Supporter Registration"
            >
              <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
                <div className="grid grid-cols-1 items-start gap-8 rounded-[6px] bg-section p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div className="space-y-6 lg:col-span-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        02 / Register Interest
                      </span>
                      <h2 className="mt-2 font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl">
                        Log Your Tier Without Online Checkout
                      </h2>
                      <p className="mt-3 font-body text-sm leading-relaxed text-heading/75">
                        Clicking Register on any tier pre-fills your Membership dispatch. No card,
                        UPI, or advance fees are collected until registered-entity banking goes live.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {QUICK_STEPS.map((step) => (
                        <div
                          key={step.num}
                          className="flex items-start gap-3 rounded-[6px] bg-background p-3.5"
                        >
                          <span className="font-sports text-xl leading-none text-primary">
                            {step.num}
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.08em] text-heading">
                              {step.title}
                            </p>
                            <p className="mt-0.5 text-xs text-heading/70">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ContactForm defaultTrack="Membership" />
                  </div>
                </div>
              </div>
            </section>

            {/* 03 / FAQS, COMPARISON & ROLLOUT */}
            <MembershipFaqSection />
          </div>
        }
      />
    </main>
  );
}
