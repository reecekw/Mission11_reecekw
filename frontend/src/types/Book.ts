export interface Book {
  id: number; // or bookId: number, depending on your database primary key
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}