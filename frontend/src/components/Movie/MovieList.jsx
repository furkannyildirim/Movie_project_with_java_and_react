import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Row, Col, Spinner, Alert, Button } from "react-bootstrap";
import axios from "axios";
import './MovieList.css'; // Özel CSS dosyası

const baseURL = "/movie/all";

const MovieList = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getAllMovies();
    }, []);

    const getAllMovies = async () => {
        try {
            setLoading(true);
            const res = await axios.get(baseURL);
            setMovies(res.data);
            setError("");
        } catch (err) {
            console.error("Movie API error:", err);
            setError("Filmler yüklenirken bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <Spinner animation="border" variant="danger" />
            </div>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger" className="text-center">
                    {error}
                </Alert>
            </Container>
        );
    }

    if (movies.length === 0) {
        return (
            <Container className="py-5">
                <Alert variant="warning" className="text-center">
                    Hiç film bulunamadı.
                </Alert>
            </Container>
        );
    }

    return (
        <div className="bg-dark min-vh-100">
            <Container className="py-5">
                <h2 className="text-white text-center mb-5">
                    <span className="me-2">🎬</span> Film Koleksiyonu
                </h2>
                <Row xs={1} md={3} lg={4} className="g-4">
                    {movies.map((movie) => (
                        <Col key={movie.id}>
                            <Card className="movie-card h-100 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={`http://localhost:8080${movie.imageUrl}`}
                                    alt={movie.title}
                                    className="movie-poster"
                                />
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="text-white">{movie.title}</Card.Title>
                                    <Card.Text className="text-gray">
                                        <strong>Yönetmen:</strong> {movie.director || "Bilinmiyor"} <br />
                                        <strong>Yıl:</strong> {movie.year || "N/A"}
                                    </Card.Text>
                                    <Button
                                        variant="danger"
                                        className="mt-auto btn-movie"
                                        as={Link}
                                        to={`/movie/${movie.id}`}
                                    >
                                        Detaylar
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default MovieList;