using Microsoft.EntityFrameworkCore;
using backend.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); // Allows you to see Swagger on Azure

// AZURE SQLITE PATH: 
var dbPath = System.IO.Path.Join(Environment.CurrentDirectory, "Bookstore.sqlite");

builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite($"Data Source={dbPath}"));

// AZURE CORS:
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

var app = builder.Build();

// Enable Swagger UI even when deployed to Azure
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AllowAll");
app.UseHttpsRedirection();

// REACT FRONTEND:
// Tell ASP.NET to serve your React files out of the wwwroot folder
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthorization();
app.MapControllers();

// Catch-all to send requests to React Router (fixes 404s when refreshing pages)
app.MapFallbackToFile("index.html");

app.Run();