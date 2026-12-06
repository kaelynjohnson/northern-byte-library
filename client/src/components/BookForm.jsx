// BookForm.jsx - form for adding a new book or editing an existing one
// The parent page gives this form a "key", so it starts fresh whenever a different book is chosen
import { useState } from 'react';

// Build the starting form values: the book's details when editing, or empty when adding
const getStartingForm = (book) => ({
  title: book ? book.title : '',
  author: book ? book.author : '',
  genre: book && book.genre ? book.genre : '',
  year: book && book.year ? String(book.year) : '',
  status: book ? book.status : 'available',
});

function BookForm({ onSave, bookToEdit, onCancel }) {
  const [formData, setFormData] = useState(getStartingForm(bookToEdit));
  const [formError, setFormError] = useState('');

  // Update the matching field each time the user types
  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  // Check the input, then pass the book up to the parent to save
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.author.trim()) {
      setFormError('Title and author are required.');
      return;
    }

    // The year is optional, but if it is filled in it must be a whole number
    let yearNumber;
    if (formData.year !== '') {
      yearNumber = Number(formData.year);
      if (!Number.isInteger(yearNumber) || yearNumber < 0 || yearNumber > 2100) {
        setFormError('Year must be a whole number, like 1937.');
        return;
      }
    }

    const wasSaved = await onSave({ ...formData, year: yearNumber });
    if (wasSaved) {
      setFormData(getStartingForm(null));
      setFormError('');
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2>{bookToEdit ? 'Edit Book' : 'Add Book'}</h2>

      {formError && <p className="error-message">{formError}</p>}

      <label htmlFor="title">Title</label>
      <input id="title" name="title" type="text" value={formData.title} onChange={handleChange} />

      <label htmlFor="author">Author</label>
      <input id="author" name="author" type="text" value={formData.author} onChange={handleChange} />

      <label htmlFor="genre">Genre</label>
      <input id="genre" name="genre" type="text" value={formData.genre} onChange={handleChange} />

      <label htmlFor="year">Year</label>
      <input id="year" name="year" type="text" value={formData.year} onChange={handleChange} />

      <label htmlFor="status">Status</label>
      <select id="status" name="status" value={formData.status} onChange={handleChange}>
        <option value="available">available</option>
        <option value="checked out">checked out</option>
      </select>

      <div className="form-buttons">
        <button type="submit" className="button">
          {bookToEdit ? 'Update' : 'Add'}
        </button>
        {bookToEdit && (
          <button type="button" className="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default BookForm;