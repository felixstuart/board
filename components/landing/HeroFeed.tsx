// Three rows of sample posts drifting in opposite directions beside the hero
// headline. Pure CSS (see .feed-track in globals.css): each row renders its
// posts twice and slides by half its width, so the loop has no seam.

const POSTS = [
  { user: "Ms. Rivera", handle: "mrivera", initials: "MR", text: "Great work on today's presentations! Grades posted by Friday.", likes: 31, faculty: true },
  { user: "Alex M.", handle: "alexm", initials: "AM", text: "Just finished our robotics competition — 2nd place! So proud of the team 🤖", likes: 24, faculty: false },
  { user: "Coach Davis", handle: "cdavis", initials: "CD", text: "Practice moved to 4:30 tomorrow. See you on the field!", likes: 42, faculty: true },
  { user: "Jordan K.", handle: "jordank", initials: "JK", text: "AP History study group in room 204 tomorrow at 3pm. #studying", likes: 8, faculty: false },
  { user: "Priya N.", handle: "priya", initials: "PN", text: "Spring musical tickets on sale! Get yours before they sell out 🎭", likes: 56, faculty: false },
  { user: "Dr. Patel", handle: "drpatel", initials: "DP", text: "College application workshop this Thursday in the auditorium.", likes: 19, faculty: true },
  { user: "Sam T.", handle: "samt", initials: "ST", text: "New mural just went up in the east hallway — check it out! 🎨", likes: 37, faculty: false },
  { user: "Principal Lee", handle: "plee", initials: "PL", text: "Reminder: Early dismissal this Friday at 1pm.", likes: 61, faculty: true },
];

type Post = (typeof POSTS)[number];

function PostCard({ post }: { post: Post }) {
  return (
    <div className="border border-chalk/25 bg-manila-deep/60 p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center bg-ditto font-display text-[0.7rem] font-bold text-manila">
          {post.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-[0.9rem] font-bold leading-tight text-chalk">
            {post.user}
          </p>
          <p className="font-marginalia text-[0.6875rem] tracking-[0.02em] text-chalk/70">
            @{post.handle}
            {post.faculty && " · Faculty"}
          </p>
        </div>
      </div>
      <p className="mt-3 font-plex text-[0.9rem] leading-[1.5] text-chalk">
        {post.text}
      </p>
      <p className="mt-3 flex items-center gap-1.5 font-marginalia text-[0.6875rem] tabular-nums text-chalk/70">
        <span className="text-grade">♥</span>
        {post.likes}
      </p>
    </div>
  );
}

function Row({ posts, reverse }: { posts: Post[]; reverse?: boolean }) {
  return (
    <div className="feed-mask overflow-hidden">
      <div className={`feed-track flex w-max gap-4 ${reverse ? "feed-track-reverse" : ""}`}>
        {[...posts, ...posts].map((post, i) => (
          // The second copy only exists to close the loop.
          <div key={i} className="w-72 flex-shrink-0" aria-hidden={i >= posts.length || undefined}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroFeed() {
  return (
    // On wide screens the rows run past the page container to the right edge of
    // the window, and line up with the top of the headline (its mt-8).
    <div
      className="space-y-4 lg:mt-8 lg:mr-[calc(-1_*_(max(0px,_(100vw_-_1240px)_/_2)_+_2.5rem))]"
      aria-label="Sample posts"
    >
      <Row posts={POSTS} />
      <Row posts={[...POSTS.slice(4), ...POSTS.slice(0, 4)]} reverse />
      <Row posts={[...POSTS].reverse()} />
    </div>
  );
}
