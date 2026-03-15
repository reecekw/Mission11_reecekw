using Microsoft.EntityFrameworkCore;
using backend.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

// Connect the database
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// Add CORS
builder.Services.AddCors();

var app = builder.Build();

// Allow the React frontend to talk to this API
app.UseCors(x => x.WithOrigins("http://localhost:5173"));

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();