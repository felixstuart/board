import Image from "next/image";

export default function Home() {
  return (
    <main className="h-screen">
      <div className="p-6">
        <h1 className="font-bold bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent tracking-wider text-2xl">
          board
        </h1>
      </div>
      <div className={"h-full text-gray-800 bg-gray-100"}>
        {/* call to action */}
        <div
          className={
            "float-left w-1/2 h-full flex items-center justify-center flex-col"
          }
        >
          <h1 className="text-4xl font-bold text-left">
            Social{" "}
            <span className="bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent">
              better.
            </span>
          </h1>
          <div className="space-x-2">
            <button className="rounded-lg p-2 bg-gradient-to-r to-blue-400 from-indigo-500 text-white">
              Request Demo
            </button>
            <button className="rounded-lg border-blue-400 text-blue-400 p-2 border-2">
              Learn More
            </button>
          </div>
        </div>

        <div
          className={
            "float-right w-1/2 h-full bg-gradient-to-b from-blue-400 to-indigo-500 rounded-l-full overflow-hidden"
          }
        >
          <div className="space-y-12 py-8"></div>
        </div>
      </div>
    </main>
  );
}
