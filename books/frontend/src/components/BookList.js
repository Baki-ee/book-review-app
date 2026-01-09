import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
];

const BookList = () => {
    return (
        <Container className="mt-4">
            <h3 className="mb-4 text-center">📚 Available Books</h3>
            <Row>
                {books.map((book) => (
                    <Col md={4} key={book.id}>
                        <Card className="mb-4 shadow-sm">
                            <Card.Body>
                                <Card.Title>{book.title}</Card.Title>
                                <Card.Text>by {book.author}</Card.Text>
                                <Button variant="primary">View Details</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default BookList;
