export default function LoanedBook({name, book_name, date}) {
    return (
        <div className="borrowed_books">
            <h5>Borrower: {name}</h5>
            <h5>Book: {book_name}</h5>
            <h5>Loaned Till: {date}</h5>
        </div>
    )
}