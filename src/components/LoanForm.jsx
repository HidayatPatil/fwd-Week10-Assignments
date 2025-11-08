export default function LoanForm({ bookTitles, onAddLoan }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.target);

    const payload = {
      borrower: data.get("name"),
      book: data.get("book"),
      period: Number(data.get("weeks")),
    };

    if (typeof onAddLoan === "function") {
      onAddLoan(payload);
    } else {
      console.log("Loan payload:", payload);
    }

  event.target.reset();
  }

  return (
    <div className="loan_form">
      <h3>Loan</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label>Borrower</label>
          <input name="name" type="text" required></input>
        </div>
        <div className="form-control">
          <label>Book</label>
          <select className="selection_field" name="book" required>
            <option value="">Select a book</option>
            {bookTitles}
          </select>
        </div>
        <div className="form-control">
          <label>Loan Period (Weeks)</label>
          <input min="1" max="4" type="number" name="weeks" required></input>
        </div>
        <button type="submit" className="add_loan">Submit</button>
      </form>
    </div>
  );
}
