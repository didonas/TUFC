"use client";

import { Check, ChevronDown, Minus } from "lucide-react";
import { useState } from "react";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";

export function MembershipFaqSection() {
  const { faqs, features, plans, onboardingSteps } = JOIN_MEMBERSHIP_DATA;

  const [activeTab, setActiveTab] = useState("faqs");
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id ?? null);

  const tabs = [
    { id: "faqs", label: "FAQs (4)" },
    { id: "compare", label: "Compare Tiers" },
    { id: "rollout", label: "How It Works" },
  ];

  return (
    <section
      id="membership-faqs"
      className="scroll-mt-24 pt-6 pb-16 sm:pt-8 sm:pb-20"
      aria-label="Membership Questions and Comparison"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              03 / Help & Comparison
            </span>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
              FAQs, Rights & Rollout
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Membership details"
            className="grid w-full grid-cols-3 gap-1.5 rounded-[6px] bg-section p-1 md:w-auto md:min-w-[420px]"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[4px] px-3 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs ${
                    selected
                      ? "bg-primary text-on-primary"
                      : "text-heading/70 hover:bg-surface hover:text-heading"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: COMPACT EXPANDABLE FAQ ACCORDION */}
        {activeTab === "faqs" && (
          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[6px] bg-section transition-colors hover:bg-surface/75"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full flex-col justify-between gap-3 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] font-sports text-lg leading-none transition-colors ${
                          isOpen
                            ? "bg-primary text-on-primary"
                            : "bg-surface text-primary"
                        }`}
                      >
                        {faq.number}
                      </span>
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-heading/75">
                        {faq.topic}
                      </span>
                      <h3 className="font-heading text-base font-bold text-heading sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-[4px] bg-background px-2.5 py-1 text-[11px] font-bold uppercase text-heading/75">
                      <span>{isOpen ? "Hide" : "Answer"}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="bg-surface px-5 py-4 sm:px-6">
                      <p className="font-body text-sm leading-relaxed text-heading/85">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: RIGHTS COMPARISON MATRIX */}
        {activeTab === "compare" && (
          <div className="overflow-x-auto rounded-[6px] bg-section p-4 sm:p-6">
            <table className="w-full min-w-[640px] border-separate border-spacing-y-2 text-left">
              <thead>
                <tr>
                  <th className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.14em] text-heading/65">
                    Supporter Right
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.level}
                      className="px-3 pb-2 text-center text-xs font-bold uppercase tracking-[0.12em] text-primary"
                    >
                      {plan.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feat) => (
                  <tr key={feat.name}>
                    <td className="rounded-l-[6px] bg-background px-4 py-3 text-xs font-semibold text-heading sm:text-sm">
                      {feat.name}
                    </td>
                    {plans.map((plan, pIdx) => {
                      const included = feat.includedIn.includes(plan.level);
                      const isLast = pIdx === plans.length - 1;
                      return (
                        <td
                          key={`${feat.name}-${plan.level}`}
                          className={`bg-background px-3 py-3 text-center ${
                            isLast ? "rounded-r-[6px]" : ""
                          }`}
                        >
                          {included ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF6EE] text-[#1E5631]">
                              <Check className="h-3.5 w-3.5" aria-label="Included" />
                            </span>
                          ) : (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-section text-heading/35">
                              <Minus className="h-3.5 w-3.5" aria-label="Not included" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: 4-STEP ROLLOUT */}
        {activeTab === "rollout" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {onboardingSteps.map((step) => (
              <article
                key={step.number}
                className="flex flex-col justify-between gap-3 rounded-[6px] bg-section p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sports text-3xl leading-none tracking-wider text-primary">
                    {step.number}
                  </span>
                  <span className="rounded-[4px] bg-surface px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    {step.phase}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-heading">
                  {step.title}
                </h3>
                <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                  {step.description}
                </p>
                <p className="text-[11px] font-semibold text-primary">
                  {step.note}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
