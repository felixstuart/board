import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getRecentPosts } from "@/utils";

export default withPageAuthRequired(
  async function HomePage() {
    const session = await getSession();
    const user = session?.user;

    const posts = await getRecentPosts();
    return (
      user && (
        <div>
          <img src={user.picture} alt={user.name} />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      )
    );
  },
  { returnTo: "/" }
);
