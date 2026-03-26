export default function OnboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex flex-col">
      {/* Wordmark */}
      <div className="p-6 flex-shrink-0">
        <h1 className="font-bold bg-gradient-to-r to-blue-400 from-indigo-500 bg-clip-text text-transparent tracking-wider text-2xl">
          board
        </h1>
      </div>
      <div className="flex-1 flex items-start justify-center px-4 py-12 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
