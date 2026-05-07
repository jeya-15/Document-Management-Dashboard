import { useEffect, useState } from "react";

import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import UploadQueue from "./components/UploadQueue";
import DocumentTable from "./components/DocumentTable";

import api from "./services/api";

function App() {
  const [uploads, setUploads] = useState([]);
  const [documents, setDocuments] = useState([]);

  // fetch docs
  const fetchDocuments = async () => {
    try {
      const res = await api.get("/documents");

      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // upload handler
  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);

    if (!files.length) return;

    // add to UI
    const uploadItems = files.map((file) => ({
      name: file.name,
      progress: 0,
    }));

    setUploads(uploadItems);

    // upload individually
    for (let i = 0; i < files.length; i++) {
      const formData = new FormData();

      formData.append("files", files[i]);

      try {
        await api.post("/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },

          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total,
            );

            setUploads((prev) =>
              prev.map((item, index) =>
                index === i ? { ...item, progress: percent } : item,
              ),
            );
          },
        });
      } catch (err) {
        console.error(err);
      }
    }

    fetchDocuments();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <UploadZone handleFileChange={handleFileChange} />

        {!!uploads.length && <UploadQueue uploads={uploads} />}

        <DocumentTable documents={documents} />
      </main>
    </div>
  );
}

export default App;
