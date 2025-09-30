import { useState, useEffect } from "react";
import { Button, Card, Container, Form, Alert, Spinner, Row, Col } from "react-bootstrap";
import axios from "axios";
import './ClassificationForm.css';

const ClassificationAddForm = () => {
    const [formData, setFormData] = useState({
        movieId: "",
        categoryId: "",
    });
    const [movies, setMovies] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const movieRes = await axios.get("http://localhost:8080/movie/all");
            setMovies(movieRes.data);
            const categoryRes = await axios.get("http://localhost:8080/category/all");
            setCategories(categoryRes.data);
            setError("");
        } catch (err) {
            console.error("Data fetch error:", err);
            setError("Filmler veya kategoriler yüklenirken bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.movieId || !formData.categoryId) {
            setError("Lütfen bir film ve kategori seçin!");
            setSuccess("");
            return;
        }

        try {
            const data = {
                movieId: parseInt(formData.movieId),
                categoryId: parseInt(formData.categoryId),
            };

            await axios.post("http://localhost:8080/classification/add", data);

            setSuccess("Eşleştirme başarıyla eklendi!");
            setError("");
            setFormData({ movieId: "", categoryId: "" });
        } catch (err) {
            console.error("Hata:", err);
            setError(err.response?.data || "Bir hata oluştu.");
            setSuccess("");
        }
    };

    if (loading) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <Spinner animation="border" variant="danger" />
            </div>
        );
    }

    if (error && !movies.length && !categories.length) {
        return (
            <Container fluid className="py-4 py-md-5">
                <Alert variant="danger" className="text-center rounded-3 shadow-sm">
                    {error}
                </Alert>
            </Container>
        );
    }

    return (
        <div className="bg-dark min-vh-100 d-flex align-items-center">
            <Container fluid className="py-4 py-md-5">
                <Row className="justify-content-center">
                    <Col xs={12} sm={10} md={8} lg={6}>
                        <Card className="classification-add-card shadow-sm">
                            <Card.Body className="p-4 p-md-5">
                                <h2 className="text-white text-center mb-4 fw-bold">
                                    🎬 Film-Kategori Eşleştirme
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
                                    <Form.Group className="mb-3" controlId="formMovie">
                                        <Form.Label>Film Seç</Form.Label>
                                        <Form.Select
                                            name="movieId"
                                            value={formData.movieId}
                                            onChange={handleChange}
                                            required
                                            className="form-control-dark"
                                        >
                                            <option value="">Bir film seçin</option>
                                            {movies.map((movie) => (
                                                <option key={movie.id} value={movie.id}>
                                                    {movie.title} ({movie.year})
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formCategory">
                                        <Form.Label>Kategori Seç</Form.Label>
                                        <Form.Select
                                            name="categoryId"
                                            value={formData.categoryId}
                                            onChange={handleChange}
                                            required
                                            className="form-control-dark"
                                        >
                                            <option value="">Bir kategori seçin</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>

                                    <div className="d-flex justify-content-center mt-4">
                                        <Button
                                            variant="success"
                                            type="submit"
                                            className="btn-add-classification rounded-pill px-4 px-md-5"
                                        >
                                            ➕ Eşleştir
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

export default ClassificationAddForm;