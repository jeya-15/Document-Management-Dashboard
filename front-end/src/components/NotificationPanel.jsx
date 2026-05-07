import api from "../services/api";

export default function NotificationPanel({
  notifications,
  open,
  fetchNotifications,
}) {
  if (!open) return null;

  // mark one read
  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);

      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  // mark all read
  const markAllRead = async () => {
    try {
      await api.patch("/notifications/read-all");

      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="absolute right-0 top-14 w-[380px] bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">
      {/* HEADER */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="font-bold text-slate-800">Notifications</h2>

        {!!notifications.length && (
          <button
            onClick={markAllRead}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* LIST */}
      <div className="max-h-[400px] overflow-y-auto">
        {!notifications.length && (
          <div className="p-6 text-center text-slate-500">No notifications</div>
        )}

        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => markAsRead(notification.id)}
            className={`w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition ${
              !notification.is_read ? "bg-blue-50" : ""
            }`}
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
          </button>
        ))}
      </div>
    </div>
  );
}
