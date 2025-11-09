export default function BookDetails({ book }) {
  if (!book) return <p>Book not found</p>;

  return (
    <div className="information_meta_data">
      <img src={book.url} />
      <div className="meta_data_contents">
        <h3>{book.title}</h3>
        <div className="data_content_structure">
          <p>Author: <span>{book.author}</span></p>
          <p>Publication: <span>{book.publisher}</span></p>
          <p>Language: <span>{book.language}</span></p>
          <p>Pages: <span>{book.pages}</span></p>
          <p>Price: <span>{book.price}</span></p>
          <p>Loan Status: <span>{book.loaned ? "Currently on loan" : "Avaialble to loan"}</span></p>
        </div>
      </div>
    </div>
  );
}
