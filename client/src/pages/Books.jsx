// Books.jsx - books page; loads books from the database for signed-in users,
// and lets an admin add, edit, and delete them
import { useState, useEffect } from 'react';
import { apiRequest } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import BookForm from '../components/BookForm.jsx';

function Books() {
  const { user, isAdmin } = useAuth();
  const [books, setBooks] = useState([]);
  const [bookToEdit, setBookToEdit] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Load the books when a signed-in user opens the page
  useEffect(() => {
    if (!user) return;
    apiRequest('/api/books')
      .then((data) => setBooks(data))
      .catch((error) => setErrorMessage(error.message));
  }, [user]);

  // Fetch the books again after an add, edit, or delete
  const refreshBooks = async () => {
    const data = await apiRequest('/api/books');
    setBooks(data);
  };

  // Add a new book, or update the one being edited, then refresh the list
  const saveBook = async (formData) => {
    try {
      if (bookToEdit) {
        await apiRequest(`/api/books/${bookToEdit._id}`, 'PUT', formData);
      } else {
        await apiRequest('/api/books', 'POST', formData);
      }
      await refreshBooks();
      setBookToEdit(null);
      setErrorMessage('');
      return true;
    } catch (error) {
      setErrorMessage(error.message);
      return false;
    }
  };

  // Delete a book by id, then refresh the list
  const deleteBook = async (bookId) => {
    try {
      await apiRequest(`/api/books/${bookId}`, 'DELETE');
      if (bookToEdit && bookToEdit._id === bookId) {
        setBookToEdit(null);
      }
      await refreshBooks();
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  // Visitors who are not signed in cannot see the books
  if (!user) {
    return (
      <section className="books">
        <h1>Library Books</h1>
        <p>Please sign in to view the books.</p>
      </section>
    );
  }

  return (
    <section className="books">
      <h1>Library Books</h1>

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {/* Only admins see the add/edit form; the key resets it when a different book is chosen */}
      {isAdmin && (
        <BookForm
          key={bookToEdit ? bookToEdit._id : 'new'}
          onSave={saveBook}
          bookToEdit={bookToEdit}
          onCancel={() => setBookToEdit(null)}
        />
      )}

      <table className="book-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Year</th>
            <th>Status</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan={isAdmin ? 6 : 5}>No books yet.</td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.genre}</td>
                <td>{book.year}</td>
                <td>{book.status}</td>
                {/* Only admins see the edit and delete buttons */}
                {isAdmin && (
                  <td>
                    <button type="button" onClick={() => setBookToEdit(book)}>Edit</button>
                    <button type="button" onClick={() => deleteBook(book._id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Books;