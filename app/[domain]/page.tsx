import { generateDynamicStyles } from "@/dynamicstyleservice";
import { prisma } from "@/utils";
import { withPageAuthRequired } from "@auth0/nextjs-auth0";

// export default async function Home({ params }: { params: { domain: string } }) {
//   // fetch the organization from the db
//   const org = await prisma.organization.findUnique({
//     where: {
//       tenant: params.domain,
//     },
//   });

//   if (org === null) {
//     return (
//       <main className="h-screen relative">
//         <div className="p-6">
//           <h1 className="font-bold bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent tracking-wider text-2xl">
//             board
//           </h1>
//         </div>
//         <div className={"h-full text-gray-800 bg-gray-100 flex text-center"}>
//           {/* call to action */}
//           <div className="m-auto justify-center items-center">
//             <h1 className="text-2xl font-bold text-red-500">
//               No Organization Found
//             </h1>
//             <p>Try a different spelling or double-check your link.</p>
//           </div>
//         </div>
//         <div className="absolute bottom-0 w-full text-center pb-4">
//           <p className="text-gray-600 text-sm">Version 2 - NextJS</p>
//         </div>
//       </main>
//     );
//   } else {
//     //   manually make the dynamic style template
//     const template = {
//       tailwindColor: org?.brandColor,
//       tailwindBrightness: org?.brandBrightness,
//     };
//     //   generate the dynamic styles
//     const dynamicStyles = generateDynamicStyles(template);
//     return (
//       <main className="h-screen relative">
//         <div className={"h-full text-gray-800 bg-gray-100 flex"}>
//           {/* call to action */}
//           <div className="m-auto justify-center items-center text-center">
//             <h1 className={`text-7xl font-bold ${dynamicStyles.text}`}>
//               {org?.name}
//             </h1>
//             <br />
//             <a className="border-2 p-4 rounded-md text-slate-400 border-slate-400" href="/api/auth/login">Login</a>
//           </div>
//         </div>
//         <div className="absolute bottom-0 w-full text-center pb-4">
//           <p className="text-gray-600 text-sm">
//             Board Technologies. Platform V2
//           </p>
//         </div>
//       </main>
//     );
//   }
// }

export default withPageAuthRequired(
  function Page() {
    return (
      <div>
        <h1>Landing</h1>
      </div>
    );
  },
  { returnTo: "/app" }
);
