export default function Book({
  title,
  subtitle,
  isbn13,
  price,
  url,
  id,
  selected,
  onSelect,
  loaned,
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
            <p>${price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
