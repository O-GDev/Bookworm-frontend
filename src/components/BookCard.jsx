import { Star, Trash2, BookImage } from "lucide-react";
import { formatDate } from "../lib/api";

function Stars({ value }) {
  return (
    <div className="stars" aria-label={`Rating ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={15} fill={n <= value ? "currentColor" : "none"} className={n <= value ? "" : "star-empty"} />
      ))}
    </div>
  );
}

export default function BookCard({ book, canDelete, onDelete, deleting }) {
  const owner = book.user || {};

  return (
    <article className="book-card">
      <div className="book-cover-wrap">
        {book.image ? (
          <img className="book-cover" src={book.image} alt={`${book.title} cover`} loading="lazy" />
        ) : (
          <div className="book-cover placeholder">
            <BookImage size={42} />
          </div>
        )}
      </div>
      <div className="book-body">
        <div className="book-top">
          <h3 className="book-title">{book.title}</h3>
          <Stars value={book.rating || 0} />
        </div>
        <p className="book-caption">{book.caption}</p>
        <div className="book-footer">
          <div className="book-author">
            <img
              className="avatar"
              style={{ width: 28, height: 28 }}
              src={owner.profileImage || `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${encodeURIComponent(owner.username || "reader")}`}
              alt={owner.username || "Reader"}
            />
            <span>{owner.username || "Unknown reader"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="book-date">{formatDate(book.createdAt)}</span>
            {canDelete && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onDelete(book._id)}
                disabled={deleting}
                aria-label="Delete book"
                title="Delete"
                style={{ padding: "6px 8px", color: "#c44b3f" }}
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
