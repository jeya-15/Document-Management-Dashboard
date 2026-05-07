import { useEffect, useState } from "react";

import { toast } from "sonner";

import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import UploadQueue from "./components/UploadQueue";
import DocumentTable from "./components/DocumentTable";

import api from "./services/api";

function App() {
  const [uploads, setUploads] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ======================
  // FETCH DOCUMENTS
  // ======================

  const fetchDocuments = async () => {
    try {
      const res = await api.get("/documents");

      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ======================
  // FETCH NOTIFICATIONS
  // ======================

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");

      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ======================
  // INITIAL LOAD
  // ======================

  useEffect(() => {
    fetchDocuments();
    fetchNotifications();
  }, []);

  // ======================
  // SSE REALTIME
  // ======================

  useEffect(() => {
    const eventSource = new EventSource(
      "http://127.0.0.1:8000/notifications/stream",
    );

    eventSource.onmessage = (event) => {
      const notification = JSON.parse(event.data);

      toast.success(notification.message);

      setNotifications((prev) => [
        {
          ...notification,
          is_read: false,
        },
        ...prev,
      ]);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  // ======================
  // FILE UPLOAD
  // ======================

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);

    if (!files.length) return;

    // bulk upload toast
    if (files.length > 3) {
      toast.info(
        `Upload in progress — processing ${files.length} files in background`,
      );
    }

    // initial upload queue
    const uploadItems = files.map((file) => ({
      name: file.name,
      progress: 0,
    }));

    setUploads(uploadItems);

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );

          // simulate individual progress
          setUploads((prev) =>
            prev.map((item) => ({
              ...item,
              progress: percent,
            })),
          );
        },
      });

      // finalize
      setUploads((prev) =>
        prev.map((item) => ({
          ...item,
          progress: 100,
        })),
      );

      fetchDocuments();
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        notifications={notifications}
        fetchNotifications={fetchNotifications}
      />
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <UploadZone handleFileChange={handleFileChange} />

        {!!uploads.length && (
          <UploadQueue uploads={uploads} clearUploads={() => setUploads([])} />
        )}

        <DocumentTable documents={documents} />
      </main>
    </div>
  );
}

export default App;
