import { useState } from "react";
import { Button, Card, Container, Form, Alert, Col, Row } from "react-bootstrap";
import axios from "axios";
import './MovieAddForm.css';
import ErrorComponent from "../ErrorComponent.jsx";

const MovieAddForm = () => {
    const [formData, setFormData] = useState({
        title: "",
        director: "",
        year: "",
        imageFile: null,
    });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "imageFile") {
            setFormData((prev) => ({ ...prev, imageFile: files[0] }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title || !formData.director || !formData.year) {
            setError("Lütfen tüm alanları doldurun!");
            setSuccess("");
            return;
        }

        try {
            const data = new FormData();
            data.append("title", formData.title);
            data.append("director", formData.director);
            data.append("year", formData.year);
            if (formData.imageFile) {
                data.append("image", formData.imageFile);
            }

            await axios.post("http://localhost:8080/movie/add", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setSuccess("Film başarıyla eklendi!");
            setError("");
            setFormData({ title: "", director: "", year: "", imageFile: null });
        } catch (err) {
            console.error("Hata:", err);
            const errorData = {
                status: err.response?.status || 500,
                error: err.response?.data?.error || err.response?.statusText || "Error",
                message: err.response?.data?.message || err.message || "An error occurred while fetching movie details.",
            };
            setError(errorData);
            setSuccess("");
        }
    };

    if (error) {
        return (
            <ErrorComponent
                status={error.status}
                error={error.error}
                message={error.message}
            />
        );
    }

    return (
        <div className="bg-dark min-vh-100 d-flex align-items-center">
            <Container className="py-4 py-md-5">
                <Row className="justify-content-center">
                    <Col xs={12} sm={10} md={8} lg={6}>
                        <Card className="movie-add-card shadow-lg">
                            <Card.Body className="p-4 p-md-5">
                                <h2 className="text-white text-center mb-4 fw-bold">
                                    🎬 Yeni Film Ekle
                                </h2>
                                {error && (
                                    <Alert variant="danger" className="rounded-3">
                                        {error}
                                    </Alert>
                                )}
                                {success && (
                                    <Alert variant="success" className="rounded-3">
                                        {success}
                                    </Alert>
                                )}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3" controlId="formTitle">
                                        <Form.Label>Başlık</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Film adı girin"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            required
                                            className="form-control-dark"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formDirector">
                                        <Form.Label>Yönetmen</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Yönetmen adı"
                                            name="director"
                                            value={formData.director}
                                            onChange={handleChange}
                                            required
                                            className="form-control-dark"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formYear">
                                        <Form.Label>Yıl</Form.Label>
                                        <Form.Control
                                            type="number"
                                            placeholder="2024"
                                            name="year"
                                            value={formData.year}
                                            onChange={handleChange}
                                            required
                                            min="1900"
                                            max="2100"
                                            className="form-control-dark"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formFile">
                                        <Form.Label>Film Posteri (Opsiyonel)</Form.Label>
                                        <Form.Control
                                            type="file"
                                            accept="image/*"
                                            name="imageFile"
                                            onChange={handleChange}
                                            className="form-control-dark"
                                        />
                                    </Form.Group>

                                    <div className="d-flex justify-content-center mt-4">
                                        <Button
                                            variant="success"
                                            type="submit"
                                            className="btn-add-movie rounded-pill px-4 px-md-5"
                                        >
                                            ➕ Ekle
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default MovieAddForm;