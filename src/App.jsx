import Book from "./components/Book";
import Modal from "./components/Modal";
import AddNewForm from "./components/AddNewForm";
import BookDetails from "./components/BookDetails";
import SimilarBooks from "./components/SimilarBooks";
import EditBookForm from "./components/EditBookForm";
import WebHeader from "./components/WebHeader";
import WebFooter from "./components/WebFooter";
import LoanForm from "./components/LoanForm";
import { useState, useEffect } from "react";
import LoanedBook from "./components/LoanedBook";

function App() {
  function loadFromLocalStorage() {
    const saved = localStorage.getItem("bookCatalog");
    return saved ? JSON.parse(saved) : [];
  }

  function saveToLocalStorage(books) {
    localStorage.setItem("bookCatalog", JSON.stringify(books));
  }

  function loadLoansFromLocalStorage() {
    const saved = localStorage.getItem("bookLoans");
    return saved ? JSON.parse(saved) : [];
  }

  function saveLoansToLocalStorage(loans) {
    localStorage.setItem("bookLoans", JSON.stringify(loans));
  }

  const [newBooks, setNewBooks] = useState(loadFromLocalStorage());
  const [loans, setLoans] = useState(loadLoansFromLocalStorage());

  useEffect(() => {
    saveToLocalStorage(newBooks);
  }, [newBooks]);

  // persist loans to localStorage
  useEffect(() => {
    saveLoansToLocalStorage(loans);
  }, [loans]);

  function AddBook(newBook) {
    setNewBooks([...newBooks, { ...newBook, selected: false }]);
  }

  function ToggleSelectionState(id) {
    setNewBooks(
      newBooks.map((book) => {
        // if it's the clicked book → toggle its selected state
        if (book.id === id) {
          return { ...book, selected: !book.selected };
        }
        // all other books → deselect
        return { ...book, selected: false };
      })
    );
  }

  function DeleteBook() {
    setNewBooks((prev) =>
      prev
        // remove only selected books that are NOT loaned
        .filter((b) => !(b.selected && !b.loaned))
        // ensure remaining books are not left selected
        .map((b) => ({ ...b, selected: false }))
    );
  }

  function hasSelectedBook() {
    return newBooks.some((book) => book.selected);
  }

  function getSelectedBook() {
    return newBooks.find((book) => book.selected);
  }

  const uniquePublishers = [
    ...new Set(newBooks.map((book) => book.publisher)),
  ].filter(Boolean);
  const [selectedPublisher, setSelectedPublisher] = useState("");
  const filterBooks = selectedPublisher
    ? newBooks.filter((book) => book.publisher === selectedPublisher)
    : newBooks;

  function handleFilterChange(e) {
    setSelectedPublisher(e.target.value);
  }

  const [view, setView] = useState("list");
  const [selectedBookId, setSelectedBookId] = useState(null);

  function PageSwitch(targetView = null, bookId = null) {
    if (targetView) {
      setView(targetView);
      setSelectedBookId(bookId);
    } else {
      setView((prev) => (prev === "list" ? "manage" : "list"));
    }
    setNewBooks((prev) => prev.map((b) => ({ ...b, selected: false })));
  }

  function handleAddLoan(payload) {
    // payload: { borrower, book, period }
    // book is the option value we set in the form (we use book id)
    const bookObj = newBooks.find((b) => String(b.id) === String(payload.book));

    // mark the book as loaned so it no longer appears in the select options
    setNewBooks((prev) =>
      prev.map((b) =>
        String(b.id) === String(payload.book) ? { ...b, loaned: true } : b
      )
    );

    const due = new Date();
    due.setDate(due.getDate() + (Number(payload.period) || 0) * 7);

    const loanObj = {
      id: Date.now(),
      borrower: payload.borrower,
      book_name: bookObj ? bookObj.title : String(payload.book),
      dueDate: due.toLocaleDateString(),
    };

    setLoans((prev) => [...prev, loanObj]);
  }

  return (
    <div className="app_body">
      <WebHeader />
      {view === "list" && (
        <div className="all_books_section">
          <div className="header_actions">
            <div className="book_filter">
              <p>Filter By Publisher</p>
              <select className="selection_field" onChange={handleFilterChange}>
                <option value="">All</option>
                {uniquePublishers.map((publisher) => (
                  <option key={publisher} value={publisher}>
                    {publisher}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="page_switch_button"
              onClick={() => PageSwitch("manage")}
            >
              Manage Loans
            </button>
          </div>
          <div className="book_listing">
            <div className="add_card">
              <Modal btnClassName="add_new" btnLabel="New">
                <AddNewForm add={AddBook} closeModal={Modal.closeModal} />
              </Modal>
              <div className="edit_book">
                <Modal
                  key={getSelectedBook()?.id || "no-selection"}
                  btnClassName="add_card_edit"
                  btnLabel="Edit"
                  disabled={!hasSelectedBook() || getSelectedBook()?.loaned}
                >
                  <EditBookForm
                    book={getSelectedBook()}
                    onUpdate={(updatedBook) => {
                      // Update the book in your books array
                      setNewBooks(
                        newBooks.map(
                          (book) =>
                            book.id === updatedBook.id
                              ? { ...updatedBook, selected: false } // ensure selected is false after update
                              : { ...book, selected: false } // deselect all other books
                        )
                      );
                    }}
                  />
                </Modal>
              </div>
              <button
                className="add_card_delete"
                onClick={DeleteBook}
                disabled={!hasSelectedBook() || getSelectedBook()?.loaned}
              >
                Delete
              </button>
            </div>
            <div className="listing_container">
              {filterBooks.map((book) => (
                <Book
                  key={book.id}
                  {...book}
                  onSelect={() => ToggleSelectionState(book.id)}
                  onViewDetails={() => PageSwitch("details", book.id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
      {view === "manage" && (
        <div className="manage_loan_section">
          <div className="header_actions">
            <h2 className="loan_title">Manage Loans</h2>
            <button
              className="page_switch_button"
              onClick={() => PageSwitch("list")}
            >
              All Books
            </button>
          </div>
          <div className="loan_management">
            {newBooks.filter((b) => !b.loaned).length === 0 ? (
              "No books to loan"
            ) : (
              <LoanForm
                bookTitles={newBooks
                  .filter((b) => !b.loaned)
                  .map((books) => (
                    <option key={books.id} value={books.id}>
                      {books.title}
                    </option>
                  ))}
                onAddLoan={handleAddLoan}
              />
            )}
            <div className="books_on_loan">
              <h3>Currently on loan</h3>
              <div className="list_loaned_books">
                {loans.length === 0
                  ? ""
                  : loans.map((l) => (
                      <LoanedBook
                        key={l.id}
                        name={l.borrower}
                        book_name={l.book_name}
                        date={l.dueDate}
                      />
                    ))}{" "}
              </div>
            </div>
          </div>
        </div>
      )}
      {view === "details" && (
        <div className="book_details">
          <div className="header_actions">
            <div className="book_title">
              <p>Books / </p>
              <div className="breadcrumb_book">
                {selectedBookId
                  ? newBooks.find((book) => book.id === selectedBookId)
                      ?.title || "Book not found"
                  : "Book Details"}
              </div>
            </div>
            <button
              className="page_switch_button"
              onClick={() => PageSwitch("list")}
            >
              Back to List
            </button>
          </div>
          <div className="book_detail_information">
            {selectedBookId && (
              <>
                <BookDetails
                  book={newBooks.find((book) => book.id === selectedBookId)}
                />
                <SimilarBooks
                  publisherName={newBooks.find((book) => book.id === selectedBookId)?.publisher}
                />
              </>
            )}
          </div>
        </div>
      )}
      <WebFooter />
    </div>
  );
}

export default App;
