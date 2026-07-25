import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Download, FileJson, FileText } from 'lucide-react';

export const ExportActions = ({ auditData, targetUrl }) => {
  const [copied, setCopied] = useState(false);

  if (!auditData) return null;

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(auditData, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy JSON:', err);
    }
  };

  const handleDownloadReport = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(auditData, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    const hostname = targetUrl.replace(/^https?:\/\//, '').replace(/[\/\\?%*:|"<>]/g, '_');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `pagepulse-audit-${hostname || 'report'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800">
      <div class="flex items-center gap-3 text-center sm:text-left">
        <div class="p-2 rounded-xl bg-indigo-600 text-white">
          <FileJson class="w-5 h-5" />
        </div>
        <div>
          <h4 class="text-sm font-bold">Export Audit Data</h4>
          <p class="text-xs text-slate-400">Share or archive JSON health statistics report</p>
        </div>
      </div>

      <div class="flex items-center gap-3 w-full sm:w-auto">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleCopyJson}
          class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {copied ? (
            <>
              <Check class="w-4 h-4 text-emerald-400" />
              <span class="text-emerald-400">Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy class="w-4 h-4 text-indigo-400" />
              <span>Copy JSON</span>
            </>
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleDownloadReport}
          class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download class="w-4 h-4" />
          <span>Download Report</span>
        </motion.button>
      </div>
    </div>
  );
};
