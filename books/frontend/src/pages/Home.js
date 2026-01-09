import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/api/books/")
            .then((res) => setBooks(res.data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <Container className="py-4">
            <h2 className="mb-4 text-center">📚 Book List</h2>

            {/* Book list as cards */}
            {books.length > 0 ? (
                books.map((book, index) => (
                    <Card key={book.id} className="mb-3 shadow-sm">
                        <Card.Body>
                            <Card.Title>
                                {index + 1}. {book.title}
                            </Card.Title>
                            <Card.Text>
                                <strong>Author:</strong> {book.author} <br />
                                <strong>Pages:</strong> {book.pages} <br />
                                <strong>Quantity:</strong> {book.quantity} <br />
                                <strong>Price:</strong> ${book.price}
                            </Card.Text>
                        </Card.Body>
                    </Card>
                ))
            ) : (
                <p className="text-center text-muted">No books available yet.</p>
            )}

            {/* Add Book Button */}
            <div className="text-center mt-4">
                <Link to="/add">
                    <Button variant="primary" size="lg">
                        ➕ Add New Book
                    </Button>
                </Link>
            </div>
        </Container>
    );
};

export default Home;
