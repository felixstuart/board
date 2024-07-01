import Image from "next/image";

export default function Home() {
  return (
    <main className="h-screen">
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
    </main>
  );
}
