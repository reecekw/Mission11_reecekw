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
// 1. Add an optional 'category' parameter
        public IActionResult GetBooks(string? category, int pageNum = 1, int pageSize = 5)
        {
            // 2. Start building the query but DO NOT execute it yet
            var query = _context.Books.AsQueryable();

            // 3. If a category was passed in from the frontend, filter the query
            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(b => b.Category == category);
            }

            // 4. Get the total count of the FILTERED list so the React pagination knows how many pages there are
            var totalBooks = query.Count();

            // 5. Apply the sorting and pagination to the final filtered query, then execute it with .ToList()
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
    }
}