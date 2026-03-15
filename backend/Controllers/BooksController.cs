using Microsoft.AspNetCore.Mvc;
using backend.Models;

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

        [HttpGet]
        public IActionResult GetBooks(int pageNum = 1, int pageSize = 5)
        {
            // 1. Sort by Title alphabetically (The AI-assisted requirement!)
            // 2. Skip the previous pages
            // 3. Take only the requested amount for the current page
            var books = _context.Books
                .OrderBy(b => b.Title)
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var totalBooks = _context.Books.Count();

            // Return both the list of books and the total count for the React pagination
            return Ok(new { 
                Books = books, 
                TotalCount = totalBooks 
            });
        }
    }
}