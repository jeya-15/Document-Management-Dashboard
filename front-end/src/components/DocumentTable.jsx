import { Download, FileText } from "lucide-react";

export default function DocumentTable({ documents }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-2xl font-bold text-slate-800">Document Library</h2>

        <span className="text-slate-500">{documents.length} documents</span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left p-5 text-sm text-slate-500">NAME</th>

              <th className="text-left p-5 text-sm text-slate-500">SIZE</th>

              <th className="text-left p-5 text-sm text-slate-500">STATUS</th>

              <th className="p-5"></th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} className="border-b border-slate-100">
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-500" />

                    <span className="font-medium text-slate-700">
                      {doc.filename}
                    </span>
                  </div>
                </td>

                <td className="p-5 text-slate-500">
                  {(doc.file_size / 1024).toFixed(1)} KB
                </td>

                <td className="p-5">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {doc.status}
                  </span>
                </td>

                <td className="p-5">
                  <a
                    href={`http://127.0.0.1:8000/documents/${doc.id}/download`}
                    target="_blank"
                  >
                    <Download className="w-5 h-5 text-blue-500" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
