import React from "react";
import Link from "next/link";
import { Profile } from "@prisma/client";
import { DynamicStyle } from "@/dynamicstyleservice";
// import { CheckBadgeIcon as Verified } from "@heroicons/react/24/outline"
export default function ProfileMini({
  user,
  theme,
}: {
  user: Profile;
  theme?: DynamicStyle;
}) {
  return (
    <div>
      <div className="flex flex-nowrap items-center align-center">
        <img
          src={user?.profileImageUrl}
          className="rounded-full h-12 w-12"
        ></img>
        <div className="pl-4 float-right dark:text-slate-50">
          <Link href={`/app/${user.handle}`}>
            <div>{user.username}</div>
            <div className={`text-sm ${theme?.text}`}>@{user.handle}</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

// export const DummyProfile = ({ user, floatingChildren }) => {
//   return (
//     <div>
//       <div className="flex flex-nowrap items-center align-center">
//         <img
//           src={user?.profileImageUrl}
//           className="rounded-full h-12 w-12"
//         ></img>
//         <div className="pl-4 float-right">
//           <p>{user.username}</p>
//           <p className="text-sm text-indigo-600">@{user.handle}</p>
//         </div>
//         <div className="float-left">{floatingChildren}</div>
//         {user?.verified ? (
//           <div className="px-4">
//             {/* <Verified className='text-indigo-600 h-6 w-6' /> */}
//           </div>
//         ) : null}
//       </div>
//     </div>
//   );
// };
