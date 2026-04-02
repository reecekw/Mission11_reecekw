import { useState, useEffect } from 'react';
import { useCart } from './CartContext';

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

// A static list of categories to populate the sidebar
const BookCategories = ["Biography", "Self-Help", "Classic", "Health", "Non-Fiction", "Business", "Sports"];

export default function BookList({ onGoToCart }: { onGoToCart: () => void }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5); 
  const [totalCount, setTotalCount] = useState(0);
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Pull the functions and variables we need from the Cart Context
  const { addToCart, totalItems } = useCart();

  useEffect(() => {
    // 1. Create the category parameter string if a category is selected
    const categoryParam = selectedCategory ? `&category=${selectedCategory}` : '';
    
    // 2. Inject pageNum, pageSize, and categoryParam into the fetch URL
    fetch(`https://booksreece-eng5dxbabzgmacdz.eastus-01.azurewebsites.net/api/books?pageNum=${pageNum}&pageSize=${pageSize}${categoryParam}`)
      .then((response) => response.json())
      .then((data) => {
        setBooks(data.books);
        setTotalCount(data.totalCount);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, [pageNum, pageSize, selectedCategory]); 

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="container mt-5">
      {/* Header & Cart Summary */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Prof. Hilton's Book Collection</h2>
        {/* NEW: Badge now updates with totalItems */}
        <button className="btn btn-outline-dark" onClick={onGoToCart}>
        🛒 Cart <span className="badge bg-danger rounded-pill ms-1">{totalItems}</span>
        </button>
      </div>

      <div className="row">
        
        {/* BOOTSTRAP: Categories Sidebar */}
        <div className="col-md-3 mb-4">
          <h4 className="mb-3">Categories</h4>
          <div className="list-group">
            <button
              className={`list-group-item list-group-item-action ${!selectedCategory ? 'active' : ''}`}
              onClick={() => { 
                setSelectedCategory(null); 
                setPageNum(1); 
              }}
            >
              All Books
            </button>
            {BookCategories.map((category) => (
              <button
                key={category}
                className={`list-group-item list-group-item-action ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => { 
                  setSelectedCategory(category); 
                  setPageNum(1); 
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Main Table */}
        <div className="col-md-9">
          
          <div className="d-flex justify-content-end mb-3">
            <div className="d-flex align-items-center">
              <label className="me-2 fw-bold">Results per page:</label>
              <select 
                className="form-select w-auto" 
                value={pageSize} 
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPageNum(1); 
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Publisher</th>
                  <th>ISBN</th>
                  <th>Category</th>
                  <th>Pages</th>
                  <th>Price</th>
                  <th>Action</th> {/* NEW: Action Header */}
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
                    <td>
                      {/* NEW: Add to Cart Button */}
                      <button 
                        className="btn btn-success btn-sm w-100" 
                        onClick={() => addToCart(book)}
                      >
                        Add to Cart
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 0 ? (
            <div className="d-flex justify-content-between align-items-center mt-3">
              <p className="mb-0">Showing Page {pageNum} of {totalPages}</p>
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
          ) : (
            <div className="alert alert-warning text-center mt-3">
              No books found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}