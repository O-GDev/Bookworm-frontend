import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import BookCard from "../components/BookCard";
import { apiRequest } from "../lib/api";

export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await apiRequest(`/books?page=${page}&limit=6`);
        if (!active) return;
        setBooks(data.books || []);
        setTotalPages(data.totalPages || 1);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load books");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [page]);

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="page-kicker">The community shelf</span>
            <h1 className="page-title">Discover your next favorite read</h1>
            <p className="page-subtitle">
              Honest recommendations from readers who love books as much as you do.
            </p>
          </div>
          <Link to="/create" className="btn btn-primary">
            Share a recommendation
          </Link>
        </div>

        {error && <div className="form-error" style={{ marginBottom: 24 }}>{error}</div>}

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Loading recommendations...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <BookOpen size={28} />
            </div>
            <h3>No recommendations yet</h3>
            <p>Be the first to share a book the community should read.</p>
            <Link to="/create" className="btn btn-primary">
              Add the first book
            </Link>
          </div>
        ) : (
          <>
            <div className="book-grid">
              {books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <span className="page-info">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
