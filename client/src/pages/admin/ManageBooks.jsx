import { useEffect, useState } from "react";
import { createBook, deleteBook, listBooks, updateBook } from "../../api/books";

export default function ManageBooks() {
    const [data, setData] = useState({ books: [], total: 0, page: 1, pages: 1 });
    const [form, setForm] = useState({ title: "", author: "", description: "", category: "General", price: 0, countInStock: 0, image: "" });
    const [editing, setEditing] = useState(null);

    const refresh = async () => {
        const res = await listBooks({ pageSize: 50 });
        setData(res);
    };

    useEffect(() => { refresh(); }, []);

    const save = async () => {
        if (editing) {
            await updateBook(editing, form);
        } else {
            await createBook(form);
        }
        setForm({ title: "", author: "", description: "", category: "General", price: 0, countInStock: 0, image: "" });
        setEditing(null);
        await refresh();
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Books</h1>
            <div className="card space-y-2 mb-6">
                <div className="grid md:grid-cols-2 gap-2">
                    <input className="input" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                    <input className="input" placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
                    <input className="input" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
                    <input className="input" placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
                    <input className="input" placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
                    <input className="input" placeholder="Count In Stock" type="number" value={form.countInStock} onChange={e => setForm({ ...form, countInStock: Number(e.target.value) })} />
                    <textarea className="input md:col-span-2" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-primary" onClick={save}>{editing ? "Update" : "Add"} Book</button>
                    {editing && <button className="btn btn-secondary" onClick={() => { setEditing(null); setForm({ title: "", author: "", description: "", category: "General", price: 0, countInStock: 0, image: "" }); }}>Cancel</button>}
                    {!editing && <button className="btn btn-secondary" onClick={() => setForm({ title: "", author: "", description: "", category: "General", price: 0, countInStock: 0, image: "" })}>Clear</button>}
                </div>
            </div>

            <div className="space-y-2">
                {data.books.map(b => (
                    <div key={b._id} className="card flex items-center justify-between">
                        <div>
                            <div className="font-semibold">{b.title} <span className="text-xs text-gray-500">({b.category})</span></div>
                            <div className="text-sm text-gray-600">{b.author}</div>
                        </div>
                        <div className="flex gap-2">
                            <button className="btn btn-secondary" onClick={() => { setEditing(b._id); setForm({ title: b.title, author: b.author, description: b.description, category: b.category, price: b.price, countInStock: b.countInStock, image: b.image || "" }); }}>Edit</button>
                            <button className="btn btn-secondary" onClick={async () => { await deleteBook(b._id); await refresh(); }}>Delete</button>
                        </div>
                    </div>
                ))}
                {data.books.length === 0 && (
                    <div className="card">No books yet. Use the form above to add your first book.</div>
                )}
            </div>
        </div>
    );
}
