import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import BookCard from "../components/BookCard";
import { useAuth } from "../context/AuthContext";
import { apiRequest, formatDate } from "../lib/api";

export default function ProfilePage() {
  const { user, token } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest("/books/mine", { token });
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load your books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const avgRating = useMemo(() => {
    if (!books.length) return 0;
    const sum = books.reduce((acc, b) => acc + (Number(b.rating) || 0), 0);
    return (sum / books.length).toFixed(1);
  }, [books]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this recommendation? This cannot be undone.");
    if (!ok) return;
    setDeletingId(id);
    try {
      await apiRequest(`/books/${id}`, { method: "DELETE", token });
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete book");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="page-kicker">Your shelf</span>
            <h1 className="page-title">Profile</h1>
            <p className="page-subtitle">Manage the recommendations you&apos;ve shared with the community.</p>
          </div>
          <Link to="/create" className="btn btn-primary">Add a book</Link>
        </div>

        <section className="profile-hero">
          <div className="profile-id">
            <img
              className="avatar lg"
              src={user?.profileImage || `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${encodeURIComponent(user?.username || "user")}`}
              alt={user?.username || "User avatar"}
            />
            <div>
              <h2 className="profile-name">{user?.username}</h2>
              <p className="profile-meta">
                {user?.email} {user?.createdAt ? `· Joined ${formatDate(user.createdAt)}` : ""}
              </p>
            </div>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{books.length}</span>
              <span className="stat-label">Books</span>
            </div>
            <div className="stat">
              <span className="stat-value">{avgRating || "—"}</span>
              <span className="stat-label">Avg rating</span>
            </div>
          </div>
        </section>

        <div className="section-head">
          <h2 className="section-title">Your recommendations</h2>
        </div>

        {error && <div className="form-error" style={{ marginBottom: 24 }}>{error}</div>}

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Loading your books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <BookOpen size={28} />
            </div>
            <h3>You haven&apos;t shared any books yet</h3>
            <p>Recommendations you add will show up here.</p>
            <Link to="/create" className="btn btn-primary">Share your first book</Link>
          </div>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                canDelete
                onDelete={handleDelete}
                deleting={deletingId === book._id}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
