import { prisma } from "@/utils";

export default async function Page({
  params: { domain },
}: {
  params: { domain: string };
}) {
  const org = await prisma.organization.findFirst({
    where: {
      tenant: domain,
    },
  });
  if (org) {
    return (
      <div className="w-full h-screen flex justify-center items-center divide-x-2 text-center align-middle">
        <h1 className="font-bold text-2xl text-slate-800 p-4">Welcome</h1>
        <h2 className="text-xl p-4 text-slate-600">{org.name}</h2>
      </div>
    );
  } else {
    return (
      <div className="w-full h-screen flex justify-center items-center divide-x-2 text-center align-middle">
        <h1 className="font-bold text-2xl text-slate-800 p-4">Welcome</h1>
        <h2 className="text-xl p-4">No organization found for {domain}</h2>
      </div>
    );
  }
}
