import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:3000";

export default function Todo() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTodos();
    }, []);

    async function fetchTodos() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/api/todos`);
            if (!res.ok) throw new Error("Failed to load todos");
            const data = await res.json();
            setTodos(Array.isArray(data) ? data : []);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }

    async function addTodo(e) {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            const res = await fetch(`${API_BASE}/api/todos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: title.trim() }),
            });
            if (!res.ok) throw new Error("Create failed");
            const created = await res.json();
            setTodos((t) => [created, ...t]);
            setTitle("");
        } catch (e) {
            setError(e.message);
        }
    }

    async function toggleTodo(todo) {
        const id = todo._id || todo.id;
        if (!id) return;
        try {
            const res = await fetch(`${API_BASE}/api/todo/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed: !todo.completed }),
            });
            if (!res.ok) throw new Error("Update failed");
            const updated = await res.json();
            setTodos((list) => list.map((t) => (t._id === id || t.id === id ? updated : t)));
        } catch (e) {
            setError(e.message);
        }
    }

    async function deleteTodo(id) {
        if (!window.confirm("Delete this todo?")) return;
        try {
            const res = await fetch(`${API_BASE}/api/todo/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Delete failed");
            setTodos((list) => list.filter((t) => !(t._id === id || t.id === id)));
        } catch (e) {
            setError(e.message);
        }
    }

    return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6">
            <header className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-800">My Stylish Todos</h1>
                    <p className="text-sm text-gray-500">Simple, fast and elegant task manager</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={fetchTodos}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm text-sm"
                        aria-label="Refresh todos"
                    >
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M21 12a9 9 0 1 1-3-6.7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M21 3v5h-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Refresh
                    </button>
                </div>
            </header>

            <form onSubmit={addTodo} className="flex gap-3 mb-6">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a new todo..."
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-gray-50 text-gray-800"
                />
                <button
                    type="submit"
                    className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold shadow-sm"
                >
                    Add
                </button>
            </form>

            {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    {error}
                </div>
            )}

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm">
                {loading ? (
                    <div className="p-8 flex flex-col items-center justify-center">
                        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-3" />
                        <p className="text-sm text-gray-500">Loading todos...</p>
                    </div>
                ) : todos.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        <svg className="mx-auto mb-3 w-12 h-12 text-indigo-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M3 7h18M5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M8 7V4a2 2 0 1 1 4 0v3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <div className="text-sm">No todos yet — add your first task above.</div>
                    </div>
                ) : (
                    <ul className="divide-y divide-gray-100 max-h-96 overflow-auto">
                        {todos.map((t) => {
                            const id = t._id || t.id;
                            return (
                                <li key={id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        <input
                                            id={`chk-${id}`}
                                            type="checkbox"
                                            checked={!!t.completed}
                                            onChange={() => toggleTodo(t)}
                                            className="w-5 h-5 text-indigo-600 rounded border-gray-300"
                                            aria-label={`Toggle ${t.title}`}
                                        />
                                        <label htmlFor={`chk-${id}`} className="cursor-pointer">
                                            <div className={`text-sm ${t.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                                                {t.title}
                                            </div>
                                            {t.description && <div className="text-xs text-gray-400 mt-0.5">{t.description}</div>}
                                        </label>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-400 hidden sm:inline">
                                            {t.completed ? "Done" : "Pending"}
                                        </span>
                                        <button
                                            onClick={() => deleteTodo(id)}
                                            className="inline-flex items-center px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-md text-sm"
                                            aria-label={`Delete ${t.title}`}
                                        >
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path d="M3 6h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>

            <footer className="mt-4 text-xs text-gray-400 text-center">
                Tip: Click a checkbox to toggle completion. Use the refresh button to reload from server.
            </footer>
        </div>
    </div>
    );
}
