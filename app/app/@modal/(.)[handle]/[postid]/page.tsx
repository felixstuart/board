import { ProfileContext } from "@/app/profilecontext";
import ProfileMini from "@/components/profilemini";
import { DynamicStyle } from "@/dynamicstyleservice";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Profile } from "@prisma/client";
import ReducedPostWrapper from "./ReducedPostWrapper";
import ClientModal from "./ClientModal";

export default async function PostModal(props: { params: Promise<{ postid: string }> }) {
  const params = await props.params;
  return (
    <ClientModal>
      <ReducedPostWrapper params={params} />
    </ClientModal>
  );
}
