import { ArrowLeft, Bell, FileUp } from "lucide-react";

import NotificationPanel from "./NotificationPanel";

export default function Header({ notifications, fetchNotifications }) {
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-4">
          <div className="w-px h-5 bg-slate-200" />

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileUp className="w-5 h-5 text-white" />
            </div>

            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-800">Document Hub</h1>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative group">
          <button className="relative p-2 rounded-lg hover:bg-slate-100">
            <Bell className="w-5 h-5 text-slate-700" />

            {!!unreadCount && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center px-1">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="hidden group-hover:block">
            <NotificationPanel
              notifications={notifications}
              open={true}
              fetchNotifications={fetchNotifications}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
