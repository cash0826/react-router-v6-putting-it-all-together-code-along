import { Link, Outlet, useOutletContext, useParams } from "react-router-dom"

function BookstoreCard() {
    {/* get value of bookstores from outlet context */}
    const { bookstores } = useOutletContext()
    {/* get id of bookstore from route params */}
    const { id } = useParams()

    {/* find bookstore id and all bookstores */}
    const bookstore = bookstores.find(b => b.id === id)
  
    if (!bookstore) return <h2>Bookstore not found.</h2>
  
    return (
      <div>
        <h2>{bookstore.name}</h2>
        <p>{bookstore.location}</p>
        <h3>📚 Available Books:</h3>
        <ul>
          {bookstore.books.map(book => (
            <li key={book.id}>
              <Link to={`books/${book.id}`}>{book.title}</Link>
            </li>
          ))}
        </ul>
        <Link to="books/new">Add New Book</Link>
        <Outlet />
      </div>
    )
}

export default BookstoreCard 