import { FileUp, Info } from "lucide-react";

export default function UploadZone({ handleFileChange }) {
  return (
    <div className="space-y-6">
      {/* INFO */}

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
