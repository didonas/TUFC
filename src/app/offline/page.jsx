"use client";

import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ROUTES } from "@/constants";

function subscribeToOnlineStatus(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getClientOnlineSnapshot() {
  return navigator.onLine;
}

function getServerOnlineSnapshot() {
  return false;
}

export default function OfflinePage() {
  const isOnline = useSyncExternalStore(
    subscribeToOnlineStatus,
    getClientOnlineSnapshot,
    getServerOnlineSnapshot,
  );

  return (
    <main className="flex min-h-[calc(100svh-var(--navbar-height))] items-center bg-background">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-20">
        <div className="inline-flex items-center gap-2 text-primary">
          {isOnline ? (
            <Wifi size={16} aria-hidden="true" />
          ) : (
            <WifiOff size={16} aria-hidden="true" />
          )}
          <span className="font-subheading text-xs font-bold uppercase tracking-[0.22em]">
            {isOnline ? "SIGNAL RESTORED • READY" : "NO SIGNAL ON THE TOUCHLINE"}
          </span>
        </div>

        <h1 className="mt-5 font-heading text-[clamp(3rem,8vw,6.75rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-heading">
          {isOnline ? "BACK ONLINE." : "CONNECTION DROPPED."}
        </h1>

        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
          {isOnline
            ? "Your internet connection has been restored. Reload to sync fresh match logs and club pages."
            : "Your device dropped off the network right before kickoff. Reconnect Wi-Fi or mobile data and refresh to rejoin."}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
          >
            <RefreshCw size={15} className="text-accent" aria-hidden="true" />
            <span>Refresh Pitch</span>
          </button>

          <Link
            href={ROUTES.HOME}
            className="rounded-sm font-subheading text-sm font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Home →
          </Link>
        </div>
      </div>
    </main>
  );
}
