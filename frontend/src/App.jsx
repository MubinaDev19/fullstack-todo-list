import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    fetch("http://localhost:4000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
        setTitle("");
      });
  }

  function handleDelete(id) {
    fetch(`http://localhost:4000/tasks/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTasks(tasks.filter((item) => item.id !== id));
    });
  }

  function handleToggle(task) {
    fetch(`http://localhost:4000/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTasks(
          tasks.map((item) => (item.id === task.id ? updatedTask : item)),
        );
      });
  }

  function handleUpdate(id) {
    if (!editText.trim()) return;
    fetch(`http://localhost:4000/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editText }),
    })
      .then((res) => res.json())
      .then((editedText) => {
        setTasks(tasks.map((item) => (item.id === id ? editedText : item)));
        setEditingId(null);
      });
  }

  useEffect(() => {
    fetch("http://localhost:4000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-start justify-center pt-14 px-4">
      <div className="w-full max-w-lg space-y-5">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100 text-center">
          Kunlik Vazifalar
        </h1>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-xl">
          <form onSubmit={handleAdd} className="flex gap-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              placeholder="Yangi vazifa kiriting..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white font-medium rounded-xl transition cursor-pointer"
            >
              Qo'shish
            </button>
          </form>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800">
            <span className="text-sm font-medium text-zinc-400">
              Vazifalar ro'yxati
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">
              {tasks.length} ta
            </span>
          </div>

          {tasks.length === 0 ? (
            <p className="text-center text-zinc-500 py-8 text-sm">
              Hozircha vazifalar yo'q
            </p>
          ) : (
            <ul className="space-y-2.5">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-2 p-3.5 bg-zinc-950/70 hover:bg-zinc-800/60 rounded-xl border border-zinc-800 transition"
                >
                  {editingId === task.id ? (
                    <div className="flex items-center gap-2 w-full">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-sm rounded-lg bg-zinc-900 border border-violet-500 text-zinc-100 focus:outline-none"
                      />
                      <button
                        onClick={() => handleUpdate(task.id)}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition cursor-pointer"
                      >
                        Saqlash
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-2.5 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition cursor-pointer"
                      >
                        Bekor
                      </button>
                    </div>
                  ) : (
                    <>
                      <div
                        onClick={() => handleToggle(task)}
                        className="flex items-center gap-3 flex-1 cursor-pointer select-none"
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold border transition ${
                            task.completed
                              ? "bg-emerald-500 border-emerald-500 text-zinc-950"
                              : "border-zinc-700 bg-zinc-900"
                          }`}
                        >
                          {task.completed ? "✓" : ""}
                        </span>
                        <span
                          className={`font-medium transition ${
                            task.completed
                              ? "line-through text-zinc-500"
                              : "text-zinc-200"
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setEditingId(task.id);
                            setEditText(task.title);
                          }}
                          className="px-2.5 py-1.5 text-xs font-medium text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 rounded-lg transition cursor-pointer"
                        >
                          Tahrirlash
                        </button>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="px-2.5 py-1.5 text-xs font-medium text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg transition cursor-pointer"
                        >
                          O'chirish
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
