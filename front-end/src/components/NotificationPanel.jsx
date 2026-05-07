export default function NotificationPanel({ notifications, open }) {
  if (!open) return null;

  return (
    <div className="absolute right-0 top-14 w-[380px] bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">
      <div className="p-4 border-b border-slate-100">
        <h2 className="font-bold text-slate-800">Notifications</h2>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {!notifications.length && (
          <div className="p-6 text-center text-slate-500">No notifications</div>
        )}

        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="p-4 border-b border-slate-100 hover:bg-slate-50"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-slate-800">
                  {notification.message}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  {new Date(
                    notification.created_at || notification.timestamp,
                  ).toLocaleString()}
                </p>
              </div>

              {!notification.is_read && (
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
