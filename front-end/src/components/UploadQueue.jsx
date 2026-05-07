import { CheckCircle2, Loader2 } from "lucide-react";

export default function UploadQueue({ uploads, clearUploads }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Upload Queue</h2>

        <button
          onClick={clearUploads}
          className="text-sm text-slate-500 hover:text-slate-700"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-4">
        {uploads.map((file, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  {file.progress === 100 ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">{file.name}</h3>

                  <p className="text-sm text-slate-500">
                    {file.progress === 100 ? "Upload complete" : "Uploading..."}
                  </p>
                </div>
              </div>

              <span className="text-sm font-medium text-slate-600">
                {file.progress}%
              </span>
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all"
                style={{
                  width: `${file.progress}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
