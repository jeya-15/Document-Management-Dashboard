import { ArrowLeft, Bell, FileUp } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-4">

          <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="w-px h-5 bg-slate-200" />

          <div className="flex items-center gap-3">

            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileUp className="w-5 h-5 text-white" />
            </div>

            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-800">
                SWS AI Document Hub
              </h1>

              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                LIVE DEMO
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100">

          <Bell className="w-5 h-5 text-slate-700" />

          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center px-1">
            1
          </span>
        </button>
      </div>
    </header>
  );
}