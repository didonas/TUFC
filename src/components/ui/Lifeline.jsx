"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { LifelineDesktop } from "@/components/ui/lifeline-utils/lifeline-desktop";
import { LifelineFireworksProvider } from "@/components/ui/lifeline-utils/lifeline-fireworks";
import { LifelineVertical } from "@/components/ui/lifeline-utils/lifeline-vertical";
import { LIFELINE_MOBILE_BREAKPOINT } from "@/components/ui/lifeline-utils/lifeline-layout";

function subscribeToBreakpoint(callback) {
  const query = window.matchMedia(`(min-width: ${LIFELINE_MOBILE_BREAKPOINT}px)`);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getClientBreakpointSnapshot() {
  return !window.matchMedia(`(min-width: ${LIFELINE_MOBILE_BREAKPOINT}px)`).matches;
}

function getServerBreakpointSnapshot() {
  return null;
}

/**
 * Responsive horizontal/vertical Lifeline component.
 */
export function Lifeline(props) {
  const isMobile = useSyncExternalStore(
    subscribeToBreakpoint,
    getClientBreakpointSnapshot,
    getServerBreakpointSnapshot,
  );

  if (isMobile === null) {
    return <div className="invisible h-full" aria-hidden="true" />;
  }

  if (isMobile) {
    return (
      <LifelineFireworksProvider>
        <div
          className={
            props.mode === "embed"
              ? cn("lifeline-typeset h-full overflow-y-auto pt-5", props.className)
              : "lifeline-typeset pt-5"
          }
        >
          <LifelineVertical {...props} />
        </div>
      </LifelineFireworksProvider>
    );
  }

  return (
    <LifelineFireworksProvider>
      <LifelineDesktop {...props} className={cn("lifeline-typeset pt-5", props.className)} />
    </LifelineFireworksProvider>
  );
}

export default Lifeline;
