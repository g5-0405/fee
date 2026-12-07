import { useEffect, useState } from "react";
import { useAuthStore } from "./useAuthStore";
import { useNotesStore } from "./useNotesStore";

export function Notes() {
  const user = useAuthStore((state) => state.user);
  const notes = useNotesStore((state) => state.notes);
  const loading = useNotesStore((state) => state.loading);
  const error = useNotesStore((state) => state.error);
  const fetchNotes = useNotesStore((state) => state.fetchNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const updateNote = useNotesStore((state) => state.updateNote);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const clearNotes = useNotesStore((state) => state.clearNotes);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchNotes(user.id);
    return clearNotes;
  }, [clearNotes, fetchNotes, user.id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    const succeeded = editingId
      ? await updateNote(editingId, title.trim(), content, user.id)
      : await addNote(title.trim(), content, user.id);

    if (succeeded) {
      setEditingId(null);
      setTitle("");
      setContent("");
    }
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content || "");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  return (
    <div className="h95 bg72 p2 ">
      <div style={{ maxWidth: "800px" }}>
        <h2>My Notes</h2>
        {error && <p role="alert">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w100 fsm bg70 mb1"
          />
          <textarea
            placeholder="Write your note..."
            rows={2}
            spellCheck={false}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="bg70 fsm br1 mb1"
          />
          <div className="fx mb2">
            <button className="bg51" type="submit" disabled={loading}>
              {editingId ? "Update Note" : "Add Note"}
            </button>
            {editingId && (
              <button className="bg51" type="button" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {loading ? (
          <p>Loading notes...</p>
        ) : notes.length === 0 ? (
          <p>No notes yet. Create your first one above!</p>
        ) : (
          <div
            className="w100"
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {notes.map((note) => (
              <div key={note.id} className="bg70 p2 br2">
                <div className="fxc jsb">
                  <h3 style={{ margin: "0 0 0.5rem 0" }}>{note.title}</h3>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="bg51" onClick={() => handleEdit(note)}>
                      Edit
                    </button>
                    <button
                      className="bg30"
                      onClick={() => deleteNote(note.id, user.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p style={{ margin: "0 0 0.75rem 0" }}>{note.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}