import { useState, useEffect } from 'react';

// This defines the "shape" of our data so TypeScript knows what to expect
type Book = {
  bookId: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
};

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5); // Defaulting to 5 per page
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:5106/api/books?pageNum=${pageNum}&pageSize=${pageSize}`)
      .then((response) => response.json())
      .then((data) => {
        setBooks(data.books);
        setTotalCount(data.totalCount);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, [pageNum, pageSize]); // Re-run this effect whenever pageNum or pageSize changes

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Prof. Hilton's Book Collection</h2>

      {/* Results Per Page Selector */}
      <div className="d-flex justify-content-end mb-3">
        <div className="d-flex align-items-center">
          <label className="me-2 fw-bold">Results per page:</label>
          <select 
            className="form-select w-auto" 
            value={pageSize} 
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1); // Reset to page 1 when changing page size
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      {/* Bootstrap Table to Display the Books */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Pages</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.bookId}>
                <td className="fw-bold">{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.isbn}</td>
                <td>{book.category}</td>
                <td>{book.pageCount}</td>
                <td>${book.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <p className="mb-0">
          Showing Page {pageNum} of {totalPages}
        </p>
        <div>
          <button 
            className="btn btn-primary me-2" 
            disabled={pageNum === 1} 
            onClick={() => setPageNum(pageNum - 1)}
          >
            Previous
          </button>
          <button 
            className="btn btn-primary" 
            disabled={pageNum >= totalPages} 
            onClick={() => setPageNum(pageNum + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}