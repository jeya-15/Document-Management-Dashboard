import { FileUp, Info } from "lucide-react";

export default function UploadZone({ handleFileChange }) {
  return (
    <div className="space-y-6">
      {/* INFO */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-700">
        <Info className="w-5 h-5 mt-0.5" />

        <p className="text-sm leading-relaxed">
          <strong>Simulated demo</strong> — upload PDFs and track progress.
          Upload 4+ files to trigger realtime notifications.
        </p>
      </div>

      {/* DROPZONE */}
      <label className="block border-2 border-dashed border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 transition-all rounded-2xl p-16 text-center cursor-pointer">
        <input
          type="file"
          multiple
          accept=".pdf"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-slate-100 flex items-center justify-center">
          <FileUp className="w-10 h-10 text-slate-400" />
        </div>

        <h2 className="text-3xl font-bold text-slate-800 mb-3">
          Drop files here or click to browse
        </h2>

        <p className="text-slate-500 mb-6">PDF files only · Up to 20MB</p>

        <div className="flex justify-center flex-wrap gap-3">
          <Badge text="Single file" />
          <Badge text="Bulk upload" />

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Try 4+ files to trigger notifications
          </span>
        </div>
      </label>
    </div>
  );
}

function Badge({ text }) {
  return (
    <span className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
      {text}
    </span>
  );
}
