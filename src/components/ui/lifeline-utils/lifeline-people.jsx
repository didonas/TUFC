import Image from "next/image";

export function aggregateLifelinePeople(marker) {
  const byName = new Map();

  for (const mentor of marker.mentors ?? []) {
    byName.set(mentor.name, {
      name: mentor.name,
      mentor: true,
      role: mentor.role,
      color: mentor.color,
      photo: mentor.photo,
    });
  }

  for (const person of marker.met ?? []) {
    const existing = byName.get(person.name);
    if (existing) {
      if (!existing.photo && person.photo) existing.photo = person.photo;
    } else {
      byName.set(person.name, {
        name: person.name,
        mentor: false,
        photo: person.photo,
      });
    }
  }

  return Array.from(byName.values());
}

export function LifelinePeople({ people, allowWrap = false }) {
  return (
    <ul
      className={`flex items-start gap-5 text-[11px] leading-[1.3] text-text/80 ${
        allowWrap ? "flex-wrap" : "flex-nowrap"
      }`}
    >
      {people.map((person) => (
        <li
          key={person.name}
          className="flex shrink-0 flex-col items-center gap-1.5 text-center"
          style={person.color ? { color: person.color } : undefined}
        >
          {person.photo && (
            <Image
              src={person.photo}
              alt={person.name}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />
          )}
          <span className="font-medium text-heading">{person.name}</span>
          {person.role && <span className="text-[10px] text-text">{person.role}</span>}
        </li>
      ))}
    </ul>
  );
}
