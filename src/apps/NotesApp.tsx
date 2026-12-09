import React, {useEffect, useState} from 'react';
import {ArrowLeft, Plus, Trash2} from 'lucide-react';
import {deleteNote, loadNotes, saveNote} from '../storage/zosDb';
import {ZosNote} from '../types/zos';

export const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState<ZosNote[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    loadNotes()
      .then((loaded) => {
        if (!mounted) return;
        setNotes(loaded);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const activeNote = notes.find((n) => n.id === activeNoteId) ?? null;

  const handleCreateNote = async () => {
    const newNote: ZosNote = {
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: '',
      content: '',
      updatedAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
    await saveNote(newNote);
  };

  const handleUpdateNote = async (field: 'title' | 'content', value: string) => {
    if (!activeNote) return;
    const updated: ZosNote = {
      ...activeNote,
      [field]: value,
      updatedAt: Date.now(),
    };
    setNotes((prev) =>
      prev
        .map((n) => (n.id === updated.id ? updated : n))
        .sort((a, b) => b.updatedAt - a.updatedAt),
    );
    await saveNote(updated);
  };

  const handleDeleteNote = async (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
    if (activeNoteId === noteId) {
      setActiveNoteId(null);
    }
    await deleteNote(noteId);
  };

  if (activeNote) {
    return (
      <div className="flex h-full flex-col p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveNoteId(null)}
            className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-[#4F6FE8] hover:bg-slate-900/[0.04] dark:text-[#8DA9FF] dark:hover:bg-white/[0.05]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Notes</span>
          </button>

          <button
            type="button"
            onClick={() => handleDeleteNote(activeNote.id)}
            aria-label="Delete note"
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-500 dark:text-slate-400"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <input
          type="text"
          value={activeNote.title}
          onChange={(e) => handleUpdateNote('title', e.target.value)}
          placeholder="Note title"
          className="mb-3 w-full rounded-xl border border-slate-900/[0.08] bg-white px-4 py-3 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#8DA9FF] focus:outline-none dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-50 dark:placeholder:text-slate-500"
        />

        <textarea
          value={activeNote.content}
          onChange={(e) => handleUpdateNote('content', e.target.value)}
          placeholder="Write your note..."
          className="flex-1 resize-none rounded-xl border border-slate-900/[0.08] bg-white p-4 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-[#8DA9FF] focus:outline-none dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-200 dark:placeholder:text-slate-500"
        />

        <p className="mt-2.5 text-right text-[11px] text-slate-400 dark:text-slate-500">
          Saved locally · {new Date(activeNote.updatedAt).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Notes</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Stored on this device ({notes.length})
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateNote}
          className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#4F6FE8] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4363DB] active:scale-95 dark:bg-[#8DA9FF] dark:text-[#0C1018] dark:hover:bg-[#9FB7FF]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">New Note</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-1 items-center justify-center text-sm text-slate-400">
          Loading notes...
        </div>
      ) : notes.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-900/10 p-6 text-center dark:border-white/10">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No notes yet</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tap New Note to write and save locally.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {notes.map((note) => (
            <div
              key={note.id}
              className="flex items-center justify-between gap-2 rounded-2xl border border-slate-900/[0.07] bg-white p-1.5 pl-4 transition-colors hover:border-[#8DA9FF]/40 dark:border-white/[0.07] dark:bg-[#171B24]"
            >
              <button
                type="button"
                onClick={() => setActiveNoteId(note.id)}
                className="flex min-h-[52px] flex-1 cursor-pointer flex-col items-start justify-center overflow-hidden py-1.5 text-left"
              >
                <span className="w-full truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {note.title.trim() || 'Untitled Note'}
                </span>
                <span className="mt-0.5 w-full truncate text-xs text-slate-500 dark:text-slate-400">
                  {note.content.trim() || 'Empty note'} ·{' '}
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDeleteNote(note.id)}
                aria-label={`Delete ${note.title || 'note'}`}
                className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
