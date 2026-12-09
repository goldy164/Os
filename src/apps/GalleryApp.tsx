import React, {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ImagePlus, ShieldCheck, Trash2} from 'lucide-react';

interface PhotoItem {
  id: string;
  name: string;
  url: string;
}

export const GalleryApp: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [photos]);

  const handleSelectPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const added: PhotoItem[] = Array.from(fileList)
      .filter((file) => file.type.startsWith('image/'))
      .map((file, idx) => ({
        id: `${file.name}_${file.lastModified}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        url: URL.createObjectURL(file),
      }));

    if (added.length > 0) {
      setPhotos((prev) => [...added, ...prev]);
    }
    e.target.value = '';
  };

  const handleClear = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setActivePhoto(null);
  };

  if (activePhoto) {
    return (
      <div className="flex h-full flex-col p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-[#4F6FE8] hover:bg-slate-900/[0.04] dark:text-[#8DA9FF] dark:hover:bg-white/[0.05]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <span className="truncate text-xs text-slate-500 dark:text-slate-400">
            {activePhoto.name}
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black/90 p-2">
          <img
            src={activePhoto.url}
            alt={activePhoto.name}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full rounded-xl object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleSelectPhotos}
        className="sr-only"
        aria-label="Choose photos from device"
      />

      <div className="flex items-start gap-3 rounded-2xl border border-slate-900/[0.07] bg-white p-3.5 dark:border-white/[0.07] dark:bg-[#171B24]">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6FE8] dark:text-[#8DA9FF]"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Select photos through your device picker to view them in ZOS Gallery without accessing
          unpermitted storage.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#4F6FE8] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4363DB] active:scale-[0.98] dark:bg-[#8DA9FF] dark:text-[#0C1018] dark:hover:bg-[#9FB7FF]"
        >
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">Add Photos</span>
        </button>

        {photos.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear gallery"
            className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border border-slate-900/[0.08] bg-white px-3 text-slate-600 transition-colors hover:text-rose-500 dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-300"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {photos.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-900/10 p-6 text-center dark:border-white/10">
          <ImagePlus className="mb-2 h-7 w-7 text-slate-400" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No photos open</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tap Add Photos to pick images from your phone.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="aspect-square cursor-pointer overflow-hidden rounded-xl border border-slate-900/10 bg-slate-900/10 transition-transform active:scale-95 dark:border-white/10"
            >
              <img
                src={photo.url}
                alt={photo.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
