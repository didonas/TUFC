"use client";

import { ArrowRight, Check, Clock, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-IN");

const RIGHTS_BADGE_STYLES = {
  fan: "bg-surface text-heading/80",
  "super-fan": "bg-primary/10 text-primary",
  member: "bg-[#FEF5E7] text-[#9A5B13]",
  "super-member": "bg-[#EEF6EE] text-[#1E5631]",
};

function AnimatedPriceValue({ amount, fallbackText }) {
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(amount);
  const currentRef = useRef(amount);

  useEffect(() => {
    const startValue = currentRef.current;
    const diff = amount - startValue;

    if (prefersReducedMotion || amount === 0 || diff === 0) {
      currentRef.current = amount;
      return undefined;
    }

    const durationMs = 420;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const nextVal = Math.round(startValue + diff * eased);
      currentRef.current = nextVal;
      setAnimatedValue(nextVal);

      if (elapsed < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [amount, prefersReducedMotion]);

  if (amount === 0) {
    return <span>{fallbackText}</span>;
  }

  const displayed = prefersReducedMotion ? amount : animatedValue;
  return <span>₹{CURRENCY_FORMATTER.format(displayed)}</span>;
}

function TierCard({
  plan,
  isSelected,
  showAnnualView,
  buttonClassName,
  onSelect,
  onRegister,
}) {
  const isPopular = Boolean(plan.popular);
  const displayAmount = showAnnualView ? plan.annualNumeric : plan.cycleNumeric;
  const periodLabel = showAnnualView ? plan.annualPeriod : plan.cyclePeriod;
  const billingLabel = showAnnualView ? plan.annualBillingNote : plan.cycleBillingNote;
  const featureItems = plan.featuresList ?? [];
  const rightsBadgeStyle =
    RIGHTS_BADGE_STYLES[plan.level] || "bg-surface text-heading";

  return (
    <article
      onClick={() => onSelect(plan)}
      className={cn(
        "relative flex h-full cursor-pointer flex-col rounded-[6px] p-5 transition-all duration-200 sm:p-6",
        isSelected
          ? "bg-surface shadow-[0_14px_34px_rgba(102,20,42,0.12)]"
          : "bg-section hover:bg-surface/80",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
          {plan.tierLabel}
        </span>

        {isPopular ? (
          <span className="inline-flex items-center gap-1 rounded-[4px] bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary">
            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
            Popular
          </span>
        ) : isSelected ? (
          <span className="inline-flex items-center gap-1 rounded-[4px] bg-background px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
            <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
            Selected
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-heading">
        {plan.name}
      </h3>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
        <span className="font-sports text-5xl leading-none tracking-tight text-heading tabular-nums">
          <AnimatedPriceValue amount={displayAmount} fallbackText={plan.priceDisplay} />
        </span>
        <span className="font-body text-xs font-semibold text-heading/70">
          {periodLabel}
        </span>
      </div>

      <p className="mt-1.5 min-h-[2.25rem] font-body text-xs leading-snug text-heading/70">
        {billingLabel}
      </p>

      <div className="mt-4">
        <span
          className={cn(
            "inline-block rounded-[4px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
            rightsBadgeStyle,
          )}
        >
          {plan.badge}
        </span>
      </div>

      <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-left">
        {featureItems.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <span className="font-body text-xs leading-snug text-heading/85">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRegister(plan);
          }}
          className={cn(
            "inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] px-4 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            isSelected || isPopular
              ? "bg-primary text-on-primary hover:bg-primary-hover"
              : "bg-background text-heading hover:bg-primary hover:text-on-primary",
            buttonClassName,
          )}
        >
          <span>{plan.ctaLabel ?? "Register"}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function PricingTable({
  plans,
  dependencyNotice = JOIN_MEMBERSHIP_DATA.dependencyNotice,
  onPlanSelect,
  defaultPlan = "super-fan",
  className,
  containerClassName,
  buttonClassName,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan);
  const [showAnnualView, setShowAnnualView] = useState(false);

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan.level);
    onPlanSelect?.(plan.level, plan);
  };

  const handleRegister = (plan) => {
    setSelectedPlan(plan.level);
    onPlanSelect?.(plan.level, plan);

    const priceSummary =
      plan.priceDisplay === "Free" ? "Free" : `${plan.priceDisplay} ${plan.intervalDisplay}`;

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("unitedfc:select-membership", {
          detail: {
            level: plan.level,
            name: plan.name,
            priceLabel: priceSummary,
          },
        }),
      );

      const target =
        document.getElementById("join-registration") ?? document.getElementById("contact-channels");
      target?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className={cn("w-full", containerClassName, className)} {...props}>
      {/* Billing View Toggle */}
      <div className="mb-8 flex justify-start sm:justify-end">
        <div className="inline-flex items-center gap-3 rounded-[6px] bg-section px-4 py-2">
          <span
            className={cn(
              "font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors",
              !showAnnualView ? "text-primary" : "text-heading/65",
            )}
          >
            Installment
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={showAnnualView}
            aria-label="Toggle between installment cycle and annual total pricing view"
            onClick={() => setShowAnnualView((prev) => !prev)}
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              showAnnualView ? "bg-primary" : "bg-surface",
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 rounded-full transition-transform duration-200",
                showAnnualView ? "translate-x-6 bg-on-primary" : "translate-x-1 bg-primary",
              )}
            />
          </button>

          <span
            className={cn(
              "font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors",
              showAnnualView ? "text-primary" : "text-heading/65",
            )}
          >
            Annual Total
          </span>
        </div>
      </div>

      {/* 4 Clean Tier Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <TierCard
            key={plan.level}
            plan={plan}
            isSelected={selectedPlan === plan.level}
            showAnnualView={showAnnualView}
            buttonClassName={buttonClassName}
            onSelect={handlePlanSelect}
            onRegister={handleRegister}
          />
        ))}
      </div>

      {/* Pre-Gateway Dependency Notice */}
      {dependencyNotice ? (
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#FEF5E7] text-[#9A5B13]">
              <Clock size={17} aria-hidden="true" />
            </div>
            <div>
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5B13]">
                {dependencyNotice.label}
              </p>
              <p className="mt-1 font-body text-xs leading-relaxed text-heading/80 sm:text-sm">
                {dependencyNotice.text}
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-[4px] bg-[#FEF5E7] px-3 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A5B13]">
            Checkout Off • Intent Only
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function MembershipPricingSection() {
  const { id, dependencyNotice, plans } = JOIN_MEMBERSHIP_DATA;

  return (
    <section
      id={id}
      className="scroll-mt-24 pt-10 pb-10 sm:pt-14 sm:pb-12"
      aria-label="Membership Tiers"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              01 / Membership Tiers
            </span>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
              Choose Your Tier
            </h2>
          </div>

          <span className="rounded-[4px] bg-section px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-heading/70">
            Provisional Draft Policy
          </span>
        </div>

        <PricingTable plans={plans} dependencyNotice={dependencyNotice} defaultPlan="super-fan" />
      </div>
    </section>
  );
}
