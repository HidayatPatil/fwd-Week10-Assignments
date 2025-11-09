import { useState, useEffect } from "react";

export default function SimilarBooks({ publisherName }) {
  const [relatedBooks, setRelatedBooks] = useState([]);

  const baseUrl = "https://api.itbook.store";

  function showRelated() {
    return `${baseUrl}/1.0/search/${publisherName}`;
  }

  useEffect(() => {
    if (!publisherName) return;

    async function fetchRelatedBooks() {
      const url = showRelated();
      const response = await fetch(url);
      const data = await response.json();
      const books = data.books || [];
      setRelatedBooks(books);
    }

    fetchRelatedBooks();
  }, [publisherName]);

  return (
    <div className="similar_books_section">
      <h3>Similar Books</h3>
      <div className="similar_books_grid">
        {relatedBooks.slice(0, 8).map((book) => (
          <div className="similar_book_card">
            <a href={book.url}>
              <img src={book.image} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
