// Four posts in a row, each showing one thing Board does, with room for a
// caption underneath: a hashtag, a photo, school colours, and a post locked to
// another school.

import ColorCard from "./ColorCard";

// Swap these for your own copy.
const CAPTIONS = [
  "Organization at its finest. Hashtags make it easy to find posts about a topic and even easier to get the right eyes on your own posts.",
  "Show & tell. Sharing with the school community is easier than ever. Now you don't have to hope students click through attachments; they're right there.",
  "Endlessly customizable. Board lets you use your own colors so your board feels like you. Go ahead, try it on.",
  "You're not Greenwood Academy and Elmwood High isn't you. Board's tight privacy controls makes it easy to share with the right people, and impossible to share with the wrong ones.",
];

// Free under the Unsplash License; served from Unsplash's CDN at card size.
const PHOTO = {
  src: "https://images.unsplash.com/photo-1632267071031-1cda764f851f?auto=format&fit=crop&w=800&q=75",
  alt: "A colourful mural of a sunrise over mountains, painted on a brick wall",
  credit: "Tim Mossholder",
  creditUrl: "https://unsplash.com/photos/a-mural-painted-on-the-side-of-a-building-cY7FReGjSgQ",
};

function Header({
  initials,
  name,
  handle,
  role,
  muted,
}: {
  initials: string;
  name: string;
  handle: string;
  role: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center font-display text-[0.75rem] font-bold text-manila ${
          muted ? "bg-chalk/60" : "bg-ditto"
        }`}
      >
        {initials}
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate font-display text-[0.95rem] font-bold text-chalk">{name}</p>
        <p className="truncate font-marginalia text-[0.6875rem] tracking-[0.02em] text-chalk/70">
          @{handle} · {role}
        </p>
      </div>
    </div>
  );
}

const card =
  "h-full border border-chalk/25 shadow-[4px_4px_0_0_rgba(34,48,42,0.12)]";

function HashtagCard() {
  return (
    <div className={`${card} bg-manila p-5`}>
      <Header initials="MD" name="Ms. Darbus" handle="msdarbus" role="Faculty" />
      <p className="mt-4 font-plex text-[0.95rem] leading-[1.55] text-chalk">
        Callbacks are posted outside the theater. Congratulations, everyone.
      </p>
      <div className="mt-5">
        <span className="bg-ditto/10 px-1.5 py-0.5 font-marginalia text-[0.8rem] tracking-[0.02em] text-ditto">
          #springmusical
        </span>
      </div>
    </div>
  );
}

function PhotoCard() {
  return (
    <div className={`${card} bg-manila p-5`}>
      <Header initials="AC" name="Art Club" handle="artclub" role="Club" />
      <p className="mt-4 font-plex text-[0.95rem] leading-[1.55] text-chalk">
        The east hallway mural is finished. Go take a look.
      </p>
      <div className="mt-4 aspect-[4/3] overflow-hidden border border-chalk/20 bg-manila-deep">
        {PHOTO.src && (
          // eslint-disable-next-line @next/next/no-img-element -- remote Unsplash image, sized by its URL
          <img
            src={PHOTO.src}
            alt={PHOTO.alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      {PHOTO.credit && (
        <p className="mt-2 font-plex text-[0.7rem] text-chalk/60">
          Photo:{" "}
          <a href={PHOTO.creditUrl} className="underline decoration-chalk/30 hover:text-ditto" target="_blank" rel="noreferrer">
            {PHOTO.credit}
          </a>{" "}
          on Unsplash
        </p>
      )}
    </div>
  );
}

function LockedCard() {
  return (
    <div className={`${card} relative overflow-hidden bg-manila-deep`}>
      {/* The post exists, but nothing about it is legible from another school. */}
      <div className="select-none p-5 blur-[6px]" aria-hidden="true">
        <Header initials="LH" name="Lincoln High" handle="lincoln" role="Faculty" muted />
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full bg-chalk/30" />
          <div className="h-3 w-4/5 bg-chalk/30" />
          <div className="h-3 w-3/5 bg-chalk/30" />
        </div>
        <div className="mt-4 aspect-[4/3] bg-gradient-to-br from-ditto/25 to-ditto/70" />
      </div>
      {/* Film grain, drawn with SVG noise. */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full mix-blend-multiply" aria-hidden="true">
        <filter id="board-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#board-grain)" opacity="0.55" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-manila/30 text-center">
        <span className="flex h-11 w-11 items-center justify-center border border-chalk/40 bg-manila">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-5 w-5 text-chalk" aria-hidden="true">
            <path
              d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk">Lincoln High</p>
        <p className="font-plex text-[0.75rem] text-chalk/80">Only visible to Lincoln High</p>
      </div>
    </div>
  );
}

export default function SchoolCards() {
  const cards = [<HashtagCard key="tag" />, <PhotoCard key="photo" />, <ColorCard
      key="color"
      className={card}
      header={<Header initials="SC" name="Student Council" handle="stuco" role="Club" />}
    />, <LockedCard key="lock" />];
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, i) => (
        <div key={i} className="flex flex-col">
          <div className="flex-1">{c}</div>
          <p className="measure mt-6 min-h-[4.5rem] font-plex text-[0.95rem] leading-[1.6] text-manila/75">
            {CAPTIONS[i]}
          </p>
        </div>
      ))}
    </div>
  );
}
