import type { Book } from '../types/Book';

const API_URL = 'https://booksreece-eng5dxbabzgmacdz.eastus-01.azurewebsites.net/api/books';

// CREATE
export const addBook = async (newBook: Book): Promise<Book> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBook),
  });
  if (!response.ok) throw new Error('Failed to add book');
  return await response.json();
};

// UPDATE
export const updateBook = async (bookId: number, updatedBook: Book): Promise<Book> => {
  const response = await fetch(`${API_URL}/${bookId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedBook),
  });
  if (!response.ok) throw new Error('Failed to update book');
  return await response.json();
};

// DELETE
export const deleteBook = async (bookId: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${bookId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete book');
};