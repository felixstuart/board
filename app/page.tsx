import BlockHomeOnSubdomains from "@/components/BlockHomeOnSubdomains";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const headersList = await headers();
  const hostname = headersList.get('host');
  console.log(hostname!.split('.'));
  if (hostname!.split('.').length >= 2) { 
      redirect(`http://${hostname}/app`);
  }
  return (
    <main className="h-screen relative">
      <div className="p-6">
        <h1 className="font-bold bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent tracking-wider text-2xl">
          board
        </h1>
      </div>
      <div className={"h-full text-gray-800 bg-gray-100 flex"}>
        {/* call to action */}
        <div className="m-auto justify-center items-center">
          <h1 className="text-7xl font-bold text-slate-600">
            Social{" "}
            <span className="bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent">
              better.
            </span>
          </h1>
        </div>
      </div>
      <div className="absolute bottom-0 w-full text-center pb-4">
        <p className="text-gray-600 text-sm">Version 2 - NextJS</p>
      </div>
    </main>
  );
}
