import { useEffect, useState } from "react";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  toggleNote,
} from "./services/noteService";

function App() {
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("all");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch notes
  const fetchNotes = async () => {
    try {
      setError("");
      setLoading(true);

      const data = await getNotes();
      setNotes(data.notes);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Delete
  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteNote(id);
      await fetchNotes();
    } catch (error) {
      console.error(error);
      setError("Failed to delete note");
    }
  };

  // Edit
  const handleEdit = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Toggle completed/pending
  const handleToggle = async (id) => {
    try {
      setError("");
      await toggleNote(id);
      await fetchNotes();
    } catch (error) {
      console.error(error);
      setError("Failed to toggle note");
    }
  };

  // Submit (create/update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      if (editingId) {
        await updateNote(editingId, {
          title,
          content,
        });

        setEditingId(null);
      } else {
        await createNote({
          title,
          content,
        });
      }

      setTitle("");
      setContent("");
      await fetchNotes();
    } catch (error) {
      console.error(error);
      setError("Failed to save note");
    }
  };

  // Filter notes
  const filteredNotes = notes.filter((note) => {
    if (filter === "completed") return note.completed === true;
    if (filter === "pending") return note.completed === false;
    return true;
  });

  // Stats
  const stats = {
    total: notes.length,
    completed: notes.filter((n) => n.completed).length,
    pending: notes.filter((n) => !n.completed).length,
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Notes App</h1>

        {/* FILTER BUTTONS */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 border rounded ${
              filter === "all" ? "bg-blue-600 text-white" : "bg-white"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 border rounded ${
              filter === "completed" ? "bg-green-600 text-white" : "bg-white"
            }`}
          >
            Completed
          </button>

          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 border rounded ${
              filter === "pending" ? "bg-yellow-500 text-white" : "bg-white"
            }`}
          >
            Pending
          </button>
        </div>

        {/* STATS SECTION */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white p-3 rounded shadow text-center">
            <p className="text-gray-500">Total</p>
            <p className="text-xl font-bold">{stats.total}</p>
          </div>

          <div className="bg-green-100 p-3 rounded shadow text-center">
            <p className="text-green-700">Completed</p>
            <p className="text-xl font-bold">{stats.completed}</p>
          </div>

          <div className="bg-yellow-100 p-3 rounded shadow text-center">
            <p className="text-yellow-700">Pending</p>
            <p className="text-xl font-bold">{stats.pending}</p>
          </div>
        </div>

        {/* ERROR */}
        {error && <p className="text-red-600 mb-4">{error}</p>}

        {/* LOADING */}
        {loading && (
          <p className="text-gray-600 mb-4">Loading notes...</p>
        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-lg shadow mb-6"
        >
          <input
            type="text"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded mb-3"
            required
          />

          <textarea
            placeholder="Note content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border p-3 rounded mb-3"
            rows="4"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {editingId ? "Update Note" : "Add Note"}
          </button>
        </form>

        {/* NOTES */}
        <div className="grid gap-4">
          {filteredNotes.length === 0 ? (
            <div className="bg-white p-4 rounded-lg shadow text-center">
              No notes found.
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note._id}
                className="bg-white p-4 rounded-lg shadow"
              >
                <h2
                  className={`font-bold text-xl ${
                    note.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {note.title}
                </h2>

                <p
                  className={`mt-2 ${
                    note.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-600"
                  }`}
                >
                  {note.content}
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded text-sm ${
                    note.completed
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {note.completed ? "Completed" : "Pending"}
                </span>

                {/* ACTIONS */}
                <div className="mt-4 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleEdit(note)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => handleToggle(note._id)}
                    className={`px-4 py-2 rounded text-white ${
                      note.completed
                        ? "bg-gray-600"
                        : "bg-green-600"
                    }`}
                  >
                    {note.completed ? "Mark Pending" : "Mark Done"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;