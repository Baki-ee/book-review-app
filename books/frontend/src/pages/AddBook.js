import React, { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function AddBook() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [pages, setPages] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://127.0.0.1:8000/api/books/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title,
                    author,
                    pages,
                    quantity,
                    price,
                }),
            });

            if (response.ok) {
                setMessage("Book added successfully!");
                // Reset fields
                setTitle("");
                setAuthor("");
                setPages("");
                setQuantity("");
                setPrice("");

                // Redirect to home after 1 second
                setTimeout(() => navigate("/"), 1000);
            } else {
                setMessage("Failed to add book. Please check the backend.");
            }
        } catch (error) {
            console.error("Error:", error);
            setMessage("Error adding book. Check console for details.");
        }
    };

    return (
        <Container className="mt-5" style={{ maxWidth: "600px" }}>
            <h2 className="mb-4 text-center">➕ Add a New Book</h2>

            {message && <Alert variant="info">{message}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formTitle">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter book title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formAuthor">
                    <Form.Label>Author</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter author name"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPages">
                    <Form.Label>Pages</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter number of pages"
                        value={pages}
                        onChange={(e) => setPages(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formQuantity">
                    <Form.Label>Quantity</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter quantity available"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPrice">
                    <Form.Label>Price ($)</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </Form.Group>

                <div className="text-center">
                    <Button variant="success" type="submit">
                        Add Book
                    </Button>
                </div>
            </Form>
        </Container>
    );
}

export default AddBook;
