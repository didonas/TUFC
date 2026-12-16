"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  MessageSquarePlus,
  Send,
  TrendingUp,
} from "lucide-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ROUTES } from "@/constants";
import { COMMUNITY_VOTING_DATA } from "@/data/community";
import { cn } from "@/lib/utils";

const STORAGE_KEYS = {
  polls: "utfc-public-poll-votes-v1",
  potw: "utfc-potw-vote-v1",
  predictor: "utfc-match-predictor-v1",
  ideas: "utfc-fan-suggestions-v1",
  upvotes: "utfc-suggestion-upvotes-v1",
};

const STORE_EVENT = "utfc:community-store-updated";
const EMPTY_OBJ = "{}";
const EMPTY_ARR = "[]";

const BADGE_PALETTE = [
  "bg-primary/10 text-primary",
  "bg-[#EEF6EE] text-[#1E5631]",
  "bg-[#FEF5E7] text-[#9A5B13]",
  "bg-[#EAF1F8] text-[#1E4D7B]",
];

function subscribeStore(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function safeParseJson(raw, fallbackValue) {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallbackValue)) {
      return Array.isArray(parsed) ? parsed : fallbackValue;
    }
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function useStoredJson(storageKey, defaultRaw, fallbackValue) {
  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(storageKey) ?? defaultRaw;
    } catch {
      return defaultRaw;
    }
  }, [storageKey, defaultRaw]);

  const getServerSnapshot = useCallback(() => defaultRaw, [defaultRaw]);

  const raw = useSyncExternalStore(subscribeStore, getSnapshot, getServerSnapshot);
  const value = safeParseJson(raw, fallbackValue);

  const setValue = useCallback(
    (nextValue) => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(nextValue));
        window.dispatchEvent(new Event(STORE_EVENT));
      } catch {
        // Ignore storage errors cleanly
      }
    },
    [storageKey],
  );

  return [value, setValue];
}

export function CommunityVotingBoard() {
  const {
    publicSection,
    potwSection,
    topPerformers,
    nextMatchPredictor,
    suggestionBox,
    communityRoutine,
    privateSection,
  } = COMMUNITY_VOTING_DATA;

  const [selectedVotes, setSelectedVotes] = useStoredJson(
    STORAGE_KEYS.polls,
    EMPTY_OBJ,
    {},
  );
  const [potwState, setPotwState] = useStoredJson(
    STORAGE_KEYS.potw,
    EMPTY_OBJ,
    {},
  );
  const [predictorState, setPredictorState] = useStoredJson(
    STORAGE_KEYS.predictor,
    EMPTY_OBJ,
    {},
  );
  const [customIdeas, setCustomIdeas] = useStoredJson(
    STORAGE_KEYS.ideas,
    EMPTY_ARR,
    [],
  );
  const [upvotedIdeas, setUpvotedIdeas] = useStoredJson(
    STORAGE_KEYS.upvotes,
    EMPTY_OBJ,
    {},
  );

  const [activeTab, setActiveTab] = useState("routine");
  const [expandedStep, setExpandedStep] = useState(null);

  const [ideaCategory, setIdeaCategory] = useState(suggestionBox.categories[0]);
  const [ideaAuthor, setIdeaAuthor] = useState("");
  const [ideaText, setIdeaText] = useState("");
  const [ideaFeedback, setIdeaFeedback] = useState("");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#private-voting") {
        setActiveTab("ballots");
      } else if (window.location.hash === "#community-routine") {
        setActiveTab("routine");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const votedPollCount = publicSection.polls.filter((poll) =>
    Boolean(selectedVotes[poll.id]),
  ).length;

  const potwChoice = potwState.choice ?? null;
  const potwTotalVotes = potwSection.nominees.reduce(
    (sum, player) => sum + player.votes + (potwChoice === player.id ? 1 : 0),
    0,
  );
  const potwLeader = [...potwSection.nominees].sort(
    (a, b) =>
      b.votes +
      (potwChoice === b.id ? 1 : 0) -
      (a.votes + (potwChoice === a.id ? 1 : 0)),
  )[0];

  const predictorChoice = predictorState.choice ?? null;
  const predictorTotal = nextMatchPredictor.options.reduce(
    (sum, opt) => sum + opt.votes + (predictorChoice === opt.id ? 1 : 0),
    0,
  );

  const allIdeas = [...customIdeas, ...suggestionBox.starterIdeas];

  const handlePollVote = (pollId, optionId) => {
    setSelectedVotes({ ...selectedVotes, [pollId]: optionId });
  };

  const handlePotwVote = (nomineeId) => {
    setPotwState({ choice: nomineeId });
  };

  const handlePredictorVote = (optionId) => {
    setPredictorState({ choice: optionId });
  };

  const handleIdeaUpvote = (ideaId) => {
    const next = { ...upvotedIdeas, [ideaId]: !upvotedIdeas[ideaId] };
    setUpvotedIdeas(next);
  };

  const handleIdeaSubmit = (event) => {
    event.preventDefault();
    const trimmed = ideaText.trim();
    if (trimmed.length < 6) {
      setIdeaFeedback("Please write at least a short sentence.");
      return;
    }

    const newIdea = {
      id: `fan-${Date.now()}`,
      category: ideaCategory,
      author: ideaAuthor.trim() || "Supporter • Chennai",
      text: trimmed,
      upvotes: 1,
    };

    setCustomIdeas([newIdea, ...customIdeas.slice(0, 7)]);
    setUpvotedIdeas({ ...upvotedIdeas, [newIdea.id]: true });
    setIdeaText("");
    setIdeaAuthor("");
    setIdeaFeedback("Added to the Supporter Idea Wall!");
  };

  const tabs = [
    { id: "routine", label: "How Polls Work" },
    { id: "windows", label: "Voting Windows" },
    { id: "ballots", label: "Member Ballots" },
  ];

  const snapshotTiles = [
    {
      label: "POTW Leader",
      value: potwLeader?.name || "Roshan Dev",
      note: `${potwTotalVotes} supporter votes`,
      pill: "bg-primary/10 text-primary",
      valClass: "text-primary",
    },
    {
      label: "Club Polls",
      value: `${votedPollCount} / ${publicSection.polls.length}`,
      note: "Polls voted by you",
      pill: "bg-[#EEF6EE] text-[#1E5631]",
      valClass: "text-[#1E5631]",
    },
    {
      label: "Next Match",
      value: "MD 02",
      note: "vs Mylapore Rangers • Dec 20",
      pill: "bg-[#EAF1F8] text-[#1E4D7B]",
      valClass: "text-[#1E4D7B]",
    },
    {
      label: "Fan Box",
      value: `${allIdeas.length} Ideas`,
      note: "Share & upvote suggestions",
      pill: "bg-[#FEF5E7] text-[#9A5B13]",
      valClass: "text-[#9A5B13]",
    },
  ];

  return (
    <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
      {/* QUICK SNAPSHOT TILES */}
      <section className="pt-10 pb-6 sm:pt-14 sm:pb-8" aria-label="Community Overview">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {snapshotTiles.map((tile) => (
              <div
                key={tile.label}
                className="flex flex-col justify-between rounded-[6px] bg-section p-4 sm:p-5"
              >
                <span
                  className={`w-fit rounded-[4px] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${tile.pill}`}
                >
                  {tile.label}
                </span>
                <p
                  className={`mt-3 truncate font-heading text-xl font-extrabold leading-tight tracking-tight sm:text-2xl ${tile.valClass}`}
                >
                  {tile.value}
                </p>
                <p className="mt-1.5 font-body text-xs font-medium text-heading/70">
                  {tile.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 01: PLAYER OF THE WEEK + TOP PERFORMERS + NEXT MATCH PREDICTOR */}
      <section className="py-6 sm:py-8" aria-label="Matchday Awards and Top Performers">
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                01 / Matchday Spotlight
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Player of the Week & Top Performers
              </h2>
            </div>
            <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase text-heading/75">
              {potwSection.matchLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* LEFT: PLAYER OF THE WEEK FAN VOTE */}
            <article className="flex flex-col justify-between rounded-[6px] bg-section p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-primary/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-primary">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {potwSection.title}
                  </span>
                  <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase tabular-nums text-heading/75">
                    {potwChoice ? "Vote Saved" : "Tap Player to Vote"}
                  </span>
                </div>

                <p className="mt-3 font-body text-xs text-heading/75 sm:text-sm">
                  {potwSection.subtitle}
                </p>

                <div className="mt-4 space-y-2.5">
                  {potwSection.nominees.map((player) => {
                    const isChosen = potwChoice === player.id;
                    const count = player.votes + (isChosen ? 1 : 0);
                    const pct =
                      potwTotalVotes > 0
                        ? Math.round((count / potwTotalVotes) * 100)
                        : 0;

                    return (
                      <button
                        key={player.id}
                        type="button"
                        onClick={() => handlePotwVote(player.id)}
                        aria-pressed={isChosen}
                        className={cn(
                          "group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[6px] p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-3.5",
                          isChosen
                            ? "bg-surface text-heading"
                            : "bg-background text-heading hover:bg-surface/80",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          style={{ width: `${pct}%` }}
                          className={cn(
                            "pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ease-out",
                            isChosen ? "bg-primary/20" : "bg-surface/90",
                          )}
                        />

                        <div className="relative z-10 flex min-w-0 flex-1 items-center gap-3">
                          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-surface">
                            <Image
                              src={player.image}
                              alt={player.name}
                              fill
                              sizes="44px"
                              className="object-cover object-top"
                            />
                          </span>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-[3px] bg-section px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-primary">
                                #{player.number}
                              </span>
                              <span className="truncate font-heading text-sm font-bold text-heading sm:text-base">
                                {player.name}
                              </span>
                              {isChosen && (
                                <span className="inline-flex items-center gap-1 rounded-[4px] bg-primary px-2 py-0.5 text-[9px] font-bold uppercase text-on-primary">
                                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                  Your Pick
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-heading/70">
                              {player.role} • {player.statLine}
                            </p>
                          </div>
                        </div>

                        <div className="relative z-10 shrink-0 text-right">
                          <span
                            className={cn(
                              "block font-sports text-2xl leading-none tabular-nums sm:text-3xl",
                              isChosen ? "text-primary" : "text-heading/80",
                            )}
                          >
                            {pct}%
                          </span>
                          <span className="text-[10px] font-semibold tabular-nums text-heading/65">
                            {count} votes
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-heading/65">
                <span>Tap another nominee anytime to change your vote.</span>
                <span className="font-bold uppercase tabular-nums text-heading/80">
                  {potwTotalVotes} total
                </span>
              </div>
            </article>

            {/* RIGHT: TOP PERFORMERS + NEXT MATCH PREDICTOR */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* TOP PERFORMERS LEADERBOARD */}
              <article className="rounded-[6px] bg-section p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#EEF6EE] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#1E5631]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Top Performers • MD 01
                  </span>
                  <span className="text-[11px] font-bold uppercase text-heading/65">
                    Rating
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  {topPerformers.map((player) => (
                    <div
                      key={player.number}
                      className="flex items-center justify-between gap-3 rounded-[4px] bg-background px-3 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="w-4 text-center font-sports text-lg leading-none text-primary">
                          {player.rank}
                        </span>
                        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-surface">
                          <Image
                            src={player.image}
                            alt={player.name}
                            fill
                            sizes="32px"
                            className="object-cover object-top"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-heading sm:text-sm">
                            {player.name}
                          </p>
                          <p className="text-[10px] font-medium text-heading/65">
                            #{player.number} • {player.position}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-[4px] bg-section px-2 py-0.5 text-[10px] font-bold text-heading/80">
                          {player.highlight}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-xs font-bold tabular-nums",
                            Number(player.rating) >= 8.0
                              ? "bg-[#1E5631] text-white"
                              : "bg-primary text-on-primary",
                          )}
                        >
                          {player.rating}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* MD 02 FAN PREDICTOR */}
              <article className="rounded-[6px] bg-section p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-primary">
                    Matchday Predictor
                  </span>
                  <span className="text-[10px] font-semibold uppercase text-heading/65">
                    {predictorTotal} picks
                  </span>
                </div>
                <p className="mt-1.5 font-heading text-sm font-bold text-heading sm:text-base">
                  {nextMatchPredictor.question}
                </p>
                <p className="mt-0.5 text-[11px] text-heading/70">
                  {nextMatchPredictor.matchLabel}
                </p>

                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {nextMatchPredictor.options.map((opt) => {
                    const isChosen = predictorChoice === opt.id;
                    const count = opt.votes + (isChosen ? 1 : 0);
                    const pct =
                      predictorTotal > 0
                        ? Math.round((count / predictorTotal) * 100)
                        : 0;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handlePredictorVote(opt.id)}
                        aria-pressed={isChosen}
                        className={cn(
                          "flex flex-col items-center rounded-[6px] px-2.5 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                          isChosen
                            ? "bg-primary text-on-primary"
                            : "bg-background text-heading hover:bg-surface",
                        )}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
                          {opt.label}
                        </span>
                        <span className="mt-1 font-sports text-xl leading-none tabular-nums">
                          {pct}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: LIVE OPEN CLUB POLLS */}
      <section className="py-6 sm:py-8" aria-label="Open Community Polls">
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                02 / Open Polls
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Club Decision Polls
              </h2>
            </div>

            <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase tabular-nums text-primary">
              {votedPollCount} of {publicSection.polls.length} Voted
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {publicSection.polls.map((poll, pollIdx) => {
              const userChoice = selectedVotes[poll.id] ?? null;
              const totalVotes = poll.options.reduce(
                (sum, opt) => sum + opt.votes + (userChoice === opt.id ? 1 : 0),
                0,
              );
              const topicClass = BADGE_PALETTE[pollIdx % BADGE_PALETTE.length];

              return (
                <article
                  key={poll.id}
                  className="flex h-full flex-col justify-between rounded-[6px] bg-section p-5 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-[4px] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${topicClass}`}
                      >
                        {poll.topic}
                      </span>
                      <span
                        className={cn(
                          "rounded-[4px] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase",
                          userChoice
                            ? "bg-primary text-on-primary"
                            : "bg-background text-heading/70",
                        )}
                      >
                        {userChoice ? "Voted" : poll.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-heading sm:text-xl">
                      {poll.question}
                    </h3>

                    {poll.context ? (
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-heading/70 sm:text-sm">
                        {poll.context}
                      </p>
                    ) : null}

                    <div className="mt-5 space-y-2.5">
                      {poll.options.map((option, optIdx) => {
                        const isChosen = userChoice === option.id;
                        const count = option.votes + (isChosen ? 1 : 0);
                        const pct =
                          totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handlePollVote(poll.id, option.id)}
                            aria-pressed={isChosen}
                            className={cn(
                              "group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[6px] p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4",
                              isChosen
                                ? "bg-surface text-heading"
                                : "bg-background text-heading hover:bg-surface/80",
                            )}
                          >
                            <span
                              aria-hidden="true"
                              style={{ width: `${pct}%` }}
                              className={cn(
                                "pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ease-out",
                                isChosen ? "bg-primary/20" : "bg-surface/90",
                              )}
                            />

                            <div className="relative z-10 flex min-w-0 flex-1 items-start gap-3">
                              <span
                                className={cn(
                                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] font-sports text-sm leading-none tracking-wider transition-colors",
                                  isChosen
                                    ? "bg-primary text-on-primary"
                                    : "bg-section text-heading/75 group-hover:text-primary",
                                )}
                              >
                                {isChosen ? (
                                  <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                                ) : (
                                  String(optIdx + 1).padStart(2, "0")
                                )}
                              </span>

                              <div className="min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "block font-subheading text-xs font-bold leading-snug transition-colors sm:text-sm",
                                    isChosen
                                      ? "text-primary"
                                      : "text-heading group-hover:text-primary",
                                  )}
                                >
                                  {option.label}
                                </span>

                                <div className="mt-1 flex flex-wrap items-center gap-2 font-body text-[11px] text-heading/65">
                                  <span className="tabular-nums">{count} votes</span>
                                  {isChosen ? (
                                    <span className="inline-flex items-center rounded-[4px] bg-primary/10 px-1.5 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
                                      Your Vote
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "relative z-10 shrink-0 pl-2 text-right font-sports text-2xl leading-none tracking-wide tabular-nums transition-colors sm:text-3xl",
                                isChosen
                                  ? "text-primary"
                                  : "text-heading/80 group-hover:text-primary",
                              )}
                            >
                              {pct}%
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-heading/65">
                    <span>
                      {userChoice
                        ? "Tap any option to switch your vote."
                        : "Tap an option above to cast your vote."}
                    </span>
                    <span className="font-semibold uppercase tracking-[0.1em] text-heading/80 tabular-nums">
                      {totalVotes} total
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: FAN SUGGESTION BOX + IDEA WALL */}
      <section className="py-6 sm:py-8" aria-label="Supporter Suggestion Box">
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                03 / Fan Voice
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Supporter Suggestion Box
              </h2>
            </div>
            <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase text-heading/70">
              Interactive Idea Wall
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* SUBMIT SUGGESTION FORM */}
            <form
              onSubmit={handleIdeaSubmit}
              className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:p-6 lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquarePlus
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-lg font-bold text-heading">
                    Drop a Club Suggestion
                  </h3>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.14em] uppercase text-heading/65">
                    Category
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestionBox.categories.map((cat) => {
                      const active = ideaCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setIdeaCategory(cat)}
                          className={cn(
                            "rounded-[4px] px-2.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                            active
                              ? "bg-primary text-on-primary"
                              : "bg-background text-heading/75 hover:bg-surface",
                          )}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fan-suggestion-input"
                    className="mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase text-heading/65"
                  >
                    Your Idea
                  </label>
                  <textarea
                    id="fan-suggestion-input"
                    rows={3}
                    maxLength={180}
                    value={ideaText}
                    onChange={(e) => {
                      setIdeaText(e.target.value);
                      if (ideaFeedback) setIdeaFeedback("");
                    }}
                    placeholder="Suggest a matchday chant, fan zone perk, clinic idea, or ground improvement..."
                    className="w-full resize-none rounded-[6px] bg-background px-3.5 py-2.5 text-sm text-heading placeholder:text-heading/45 focus:outline-2 focus:outline-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fan-author-input"
                    className="mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase text-heading/65"
                  >
                    Name & Neighbourhood (Optional)
                  </label>
                  <input
                    id="fan-author-input"
                    type="text"
                    maxLength={45}
                    value={ideaAuthor}
                    onChange={(e) => setIdeaAuthor(e.target.value)}
                    placeholder="e.g. Vignesh K. • Anna Nagar"
                    className="w-full rounded-[6px] bg-background px-3.5 py-2.5 text-sm text-heading placeholder:text-heading/45 focus:outline-2 focus:outline-primary"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Post Idea</span>
                </button>

                {ideaFeedback && (
                  <span className="text-xs font-semibold text-primary">
                    {ideaFeedback}
                  </span>
                )}
              </div>
            </form>

            {/* COMMUNITY IDEA WALL */}
            <div className="space-y-3 lg:col-span-7">
              {allIdeas.map((idea, idx) => {
                const hasUpvoted = Boolean(upvotedIdeas[idea.id]);
                const totalUpvotes = idea.upvotes + (hasUpvoted ? 1 : 0);
                const badgeStyle = BADGE_PALETTE[idx % BADGE_PALETTE.length];

                return (
                  <article
                    key={idea.id}
                    className="flex items-start justify-between gap-4 rounded-[6px] bg-section p-4 sm:p-5"
                  >
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-[4px] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase ${badgeStyle}`}
                        >
                          {idea.category}
                        </span>
                        <span className="text-xs font-semibold text-heading/65">
                          {idea.author}
                        </span>
                      </div>
                      <p className="font-body text-sm leading-relaxed text-heading">
                        {idea.text}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleIdeaUpvote(idea.id)}
                      aria-pressed={hasUpvoted}
                      aria-label={`Upvote suggestion (${totalUpvotes} votes)`}
                      className={cn(
                        "flex min-w-[54px] shrink-0 flex-col items-center justify-center rounded-[6px] px-2.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        hasUpvoted
                          ? "bg-primary text-on-primary"
                          : "bg-background text-heading hover:bg-surface",
                      )}
                    >
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      <span className="font-sports text-lg leading-none tabular-nums">
                        {totalUpvotes}
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: PROCESS, WINDOWS & MEMBER BALLOTS UNDER CLEAN TABS */}
      <section
        id="community-routine"
        className="scroll-mt-24 py-8 sm:py-12"
        aria-label="Community Routine and Member Ballots"
      >
        <div
          id="private-voting"
          className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)] scroll-mt-24"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                04 / Workflow & Access
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Rules, Schedule & Ballots
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Community workflow sections"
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
                    className={`rounded-[4px] px-3 py-2.5 text-center text-[11px] font-bold tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs ${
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

          {activeTab === "routine" && (
            <div className="space-y-3">
              {communityRoutine.proposalStandards.map((item) => {
                const isOpen = expandedStep === item.step;

                return (
                  <div
                    key={item.step}
                    className="overflow-hidden rounded-[6px] bg-section transition-colors hover:bg-surface/75"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedStep(isOpen ? null : item.step)}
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
                          {item.step}
                        </span>
                        <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-heading/75">
                          {item.phase}
                        </span>
                        <h3 className="font-heading text-base font-bold text-heading sm:text-lg">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="rounded-[4px] bg-background px-3 py-1 text-[11px] font-bold tracking-[0.08em] uppercase text-primary">
                          {item.standard}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-[4px] bg-background px-2.5 py-1 text-[11px] font-bold uppercase text-heading/75">
                          <span>{isOpen ? "Hide" : "Read"}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="bg-surface px-5 py-4 sm:px-6">
                        <p className="font-body text-sm leading-relaxed text-heading/85">
                          {item.rule}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "windows" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {communityRoutine.seasonalSchedule.windows.map((win) => (
                <article
                  key={win.code}
                  className="flex flex-col justify-between gap-3 rounded-[6px] bg-section p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sports text-2xl leading-none tracking-wider text-primary">
                      {win.code}
                    </span>
                    <span className="rounded-[4px] bg-surface px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-primary">
                      {win.cadence}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                    {win.title}
                  </h3>
                  <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                    {win.detail}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === "ballots" && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#FEF5E7] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#9A5B13]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    {privateSection.gateStatus.badge}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                    {privateSection.gateStatus.label}
                  </h3>
                  <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                    {privateSection.gateStatus.detail}
                  </p>
                </div>

                <Link
                  href={`${ROUTES.JOIN}#membership`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>View Tiers</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {privateSection.eligibilityTiers.map((row) => (
                  <div
                    key={row.tier}
                    className="flex flex-col justify-between gap-3 rounded-[6px] bg-section p-4 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-base font-bold text-heading">
                          {row.tier}
                        </span>
                        <span
                          className={`rounded-[4px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                            row.eligible
                              ? "bg-[#EEF6EE] text-[#1E5631]"
                              : "bg-surface text-heading/70"
                          }`}
                        >
                          {row.eligible ? "Eligible" : "Open Polls"}
                        </span>
                      </div>
                      <p className="mt-1 font-sports text-2xl leading-none text-primary">
                        {row.cost}
                      </p>
                    </div>

                    <div className="space-y-1 rounded-[4px] bg-surface p-3 text-xs">
                      <p className="font-bold text-heading">{row.voteAccess}</p>
                      <p className="text-heading/70">{row.electionAccess}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* COMPACT CTA FOOTER STRIP */}
      <section className="pt-2 pb-16 sm:pt-4 sm:pb-20">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[6px] bg-primary p-6 text-on-primary sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-accent">
                Secret Ballot Access
              </p>
              <h3 className="font-heading text-xl font-bold text-on-primary sm:text-2xl">
                Unlock verified member voting when payment onboarding goes live.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`${ROUTES.JOIN}#membership`}
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>Explore Membership Tiers</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.FAN_OWNED}
                className="inline-flex items-center gap-2 rounded-full bg-primary-hover px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-on-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>How Governance Works</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
