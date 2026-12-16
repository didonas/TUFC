export const LIFELINE_CURRENT_YEAR = 2026;

/**
 * Replaces event copy per year without disturbing images, effects, or marker geometry.
 *
 * @param {Array} markers
 * @param {Record<number, string[]>} texts
 */
export function localizeLifelineMarkers(markers, texts) {
  return markers.map((marker) => {
    const translated = texts[marker.year];
    if (!translated) return marker;

    const events = marker.events.map((event, index) => {
      const text = translated[index];
      if (text === undefined) return event;
      if (typeof event === "string") return text;
      if (Array.isArray(event)) return event;
      return { ...event, text };
    });

    return { ...marker, events };
  });
}

/**
 * Generates a continuous year-by-year Lifeline marker array from `birthYear` to `endYear`.
 */
export function defineLifeline(input) {
  const { milestones, ...record } = input;
  const lastYear = input.endYear ?? LIFELINE_CURRENT_YEAR;
  const markers = [];
  const today = new Date();

  for (let year = input.birthYear; year <= lastYear; year++) {
    const milestone = milestones[year];
    const birthdayPending =
      year === LIFELINE_CURRENT_YEAR &&
      input.birthday &&
      (today.getMonth() + 1 < input.birthday.month ||
        (today.getMonth() + 1 === input.birthday.month && today.getDate() < input.birthday.day));
    const age = birthdayPending ? year - input.birthYear - 1 : undefined;

    markers.push(
      milestone
        ? { year, ...(age !== undefined && { age }), ...milestone }
        : {
            id: `year-${year}`,
            year,
            events: [],
            ...(age !== undefined && { age }),
          },
    );
  }

  return { ...record, markers };
}
