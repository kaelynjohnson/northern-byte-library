// Home.jsx - landing page with a welcome message and links to the books and sign in pages
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Home() {
  const { user } = useAuth();

  return (
    <section className="home">
      <h1>Welcome to the Northern Byte Library</h1>
      <p className="home-intro">
        Browse the library's books, and sign in to see what is available.
        Admins can add, edit, and delete books.
      </p>
      <p className="home-intro">
        New update: this page was changed through our CI/CD pipeline,
        and went live automatically after merging to main.
      </p>

      {user ? (
        <Link to="/books" className="button">View Books</Link>
      ) : (
        <Link to="/signin" className="button">Sign In</Link>
      )}
    </section>
  );
}

export default Home;