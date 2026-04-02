using Microsoft.AspNetCore.Mvc;
using backend.Models;
using System.Linq;

namespace BookstoreAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly BookstoreContext _context;

        public BooksController(BookstoreContext context)
        {
            _context = context;
        }

        // READ: Get all books (with pagination and filtering)
        [HttpGet]
        public IActionResult GetBooks(string? category, int pageNum = 1, int pageSize = 5)
        {
            // Start building the query but DO NOT execute it yet
            var query = _context.Books.AsQueryable();

            // If a category was passed in from the frontend, filter the query
            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(b => b.Category == category);
            }

            // Get the total count of the FILTERED list so the React pagination knows how many pages there are
            var totalBooks = query.Count();

            // Apply the sorting and pagination to the final filtered query, then execute it with .ToList()
            var books = query
                .OrderBy(b => b.Title)
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new { 
                Books = books, 
                TotalCount = totalBooks 
            });
        }

        // CREATE: Add a new book
        [HttpPost]
        public IActionResult AddBook([FromBody] Book newBook)
        {
            _context.Books.Add(newBook);
            _context.SaveChanges();
            return Ok(newBook);
        }

        // UPDATE: Modify an existing book
        [HttpPut("{id}")]
        public IActionResult UpdateBook(int id, [FromBody] Book updatedBook)
        {
            var existingBook = _context.Books.Find(id);

            if (existingBook == null)
            {
                return NotFound(new { message = "Book not found" });
            }

            // Map updated properties to the existing database record
            existingBook.Title = updatedBook.Title;
            existingBook.Author = updatedBook.Author;
            existingBook.Publisher = updatedBook.Publisher;
            existingBook.Isbn = updatedBook.Isbn;
            existingBook.Classification = updatedBook.Classification;
            existingBook.Category = updatedBook.Category;
            existingBook.PageCount = updatedBook.PageCount;
            existingBook.Price = updatedBook.Price;

            _context.Books.Update(existingBook);
            _context.SaveChanges();

            return Ok(existingBook);
        }

        // DELETE: Remove a book
        [HttpDelete("{id}")]
        public IActionResult DeleteBook(int id)
        {
            var book = _context.Books.Find(id);

            if (book == null)
            {
                return NotFound(new { message = "Book not found" });
            }

            _context.Books.Remove(book);
            _context.SaveChanges();

            // Returns a 204 No Content status, which is the standard success response for a DELETE request
            return NoContent(); 
        }
    }
}