export default function Book({
  title,
  subtitle,
  isbn13,
  price,
  url,
  id,
  selected,
  onSelect,
  onViewDetails,
  loaned,
  author,
}) {
  return (
    <div className="book_container" onClick={onSelect}>
      <div
        className={`catalog_book ${selected ? "catalog_book_selection" : ""}`}
      >
        {loaned && (
          <div className="loan_status">
            <h4>On Loan</h4>
          </div>
        )}
        <img className="book_image" src={url} />
        <div className="book_data">
          <div className="author_name">
            <p>{author}</p>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onViewDetails?.();
            }}>Details</a>
          </div>
        </div>
      </div>
    </div>
  );
}
