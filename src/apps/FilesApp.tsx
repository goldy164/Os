import React, {useRef, useState} from 'react';
import {FileText, FolderOpen, ShieldCheck, Trash2} from 'lucide-react';
import {SelectedFileItem} from '../types/zos';

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, index);
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`;
}

export const FilesApp: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<SelectedFileItem[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const mapped: SelectedFileItem[] = Array.from(fileList).map((file, idx) => ({
      id: `${file.name}_${file.size}_${file.lastModified}_${idx}`,
      name: file.name,
      size: file.size,
      type: file.type || 'Unknown type',
      lastModified: file.lastModified,
    }));

    setFiles((prev) => [...mapped, ...prev]);
    e.target.value = '';
  };

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      {/* Hidden native browser/Android Chrome file picker */}
      <input
        ref={inputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Choose files from device"
      />

      {/* Permission & Sandbox Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-900/[0.07] bg-white p-3.5 dark:border-white/[0.07] dark:bg-[#171B24]">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6FE8] dark:text-[#8DA9FF]"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Browser security restricts direct storage browsing. Select files explicitly through your
          device picker to inspect their details here.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#4F6FE8] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4363DB] active:scale-[0.98] dark:bg-[#8DA9FF] dark:text-[#0C1018] dark:hover:bg-[#9FB7FF]"
        >
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">Select Files</span>
        </button>

        {files.length > 0 && (
          <button
            type="button"
            onClick={() => setFiles([])}
            aria-label="Clear file list"
            className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border border-slate-900/[0.08] bg-white px-3 text-slate-600 transition-colors hover:text-rose-500 dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-300"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Selected Files List */}
      {files.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-900/10 p-6 text-center dark:border-white/10">
          <FileText className="mb-2 h-7 w-7 text-slate-400" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No files selected
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tap Select Files to open Android Chrome&apos;s file picker.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {files.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-900/[0.07] bg-white px-4 py-3 dark:border-white/[0.07] dark:bg-[#171B24]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8DA9FF]/15 text-[#4F6FE8] dark:text-[#8DA9FF]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {item.type} · {new Date(item.lastModified).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <span className="font-mono-tech shrink-0 text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">
                {formatBytes(item.size)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
