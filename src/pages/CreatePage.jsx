import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, ImagePlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { apiRequest, readFileAsDataUrl } from "../lib/api";

export default function CreatePage() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [imageData, setImageData] = useState("");
  const [imageName, setImageName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be 2MB or smaller.");
      return;
    }
    setError("");
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImageData(dataUrl);
      setImageName(file.name);
    } catch {
      setError("Could not read the selected image.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !caption.trim() || !imageData || !rating) {
      setError("Please fill in all fields and pick a rating.");
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest("/books", {
        method: "POST",
        token,
        body: { title: title.trim(), caption: caption.trim(), image: imageData, rating },
      });
      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to create recommendation");
    } finally {
      setSubmitting(false);
    }
  };

  const activeRating = hoverRating || rating;

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="page-kicker">New recommendation</span>
            <h1 className="page-title">Share a book you loved</h1>
            <p className="page-subtitle">
              Add a cover, your thoughts, and a rating to help others find their next read.
            </p>
          </div>
        </div>

        <div className="create-layout">
          <div className="panel">
            <h2 className="panel-title">Book details</h2>
            <form className="form" onSubmit={handleSubmit}>
              {error && <div className="form-error">{error}</div>}

              <div className="field">
                <label htmlFor="title">Book title</label>
                <input
                  id="title"
                  className="input"
                  type="text"
                  placeholder="e.g. The Great Gatsby"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="caption">Your recommendation</label>
                <textarea
                  id="caption"
                  className="input"
                  placeholder="What made this book worth reading?"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Rating</label>
                <div className="rating-row">
                  <div className="rating-picker" onMouseLeave={() => setHoverRating(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`rating-btn ${n <= activeRating ? "active" : ""}`}
                        onMouseEnter={() => setHoverRating(n)}
                        onClick={() => setRating(n)}
                        aria-label={`Rate ${n} out of 5`}
                      >
                        <Star size={28} fill={n <= activeRating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  <span className="rating-label">
                    {activeRating ? `${activeRating} / 5` : "Select a rating"}
                  </span>
                </div>
              </div>

              <div className="field">
                <label htmlFor="image">Cover image</label>
                <input
                  id="image"
                  className="file-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                />
                <p className="field-hint">JPG or PNG, up to 2MB. {imageName ? `Selected: ${imageName}` : ""}</p>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
                <button className="btn btn-primary" type="submit" disabled={submitting}>
                  {submitting ? "Publishing..." : "Publish recommendation"}
                </button>
                <button className="btn btn-secondary" type="button" onClick={() => navigate(-1)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <div className="preview-card">
            <span className="preview-label">Cover preview</span>
            <div className={`image-preview ${imageData ? "" : "empty"}`}>
              {imageData ? (
                <img src={imageData} alt="Selected cover preview" />
              ) : (
                <>
                  <ImagePlus size={32} />
                  <span>Your cover will appear here</span>
                </>
              )}
            </div>
            <div className="notice" style={{ marginTop: 18 }}>
              Tip: a clear cover photo makes your recommendation easier to spot in the feed.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
