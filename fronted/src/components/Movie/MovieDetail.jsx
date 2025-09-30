import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Spinner, Alert, Row, Col } from "react-bootstrap";
import axios from "axios";
import './MovieDetail.css';
import ErrorComponent from "../ErrorComponent.jsx";

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getMovieDetails = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`http://localhost:8080/movie/get/${id}`);
            if (!res.data || typeof res.data !== 'object') {
                throw new Error("Invalid movie data received");
            }
            setMovie(res.data);
            console.log(res.data); // Log res.data instead of movie
            setError(null);
        } catch (err) {
            const errorData = {
                status: err.response?.status || 500,
                error: err.response?.data?.error || err.response?.statusText || "Error",
                message: err.response?.data?.message || err.message || "An error occurred while fetching movie details.",
            };
            setError(errorData);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMovieDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <Spinner animation="border" variant="danger" />
            </div>
        );
    }

    if (error) {
        return (
            <ErrorComponent
                status={error.status}
                error={error.error}
                message={error.message}
            />
        );
    }

    if (!movie) {
        return (
            <Container fluid className="py-4 py-md-5">
                <Alert variant="warning" className="text-center rounded-3">
                    Movie not found.
                </Alert>
            </Container>
        );
    }

    const imageUrl = movie.imageUrl
        ? movie.imageUrl.startsWith('http')
            ? movie.imageUrl
            : `http://localhost:8080${movie.imageUrl}`
        : "https://via.placeholder.com/300x450?text=Film+Poster";

    return (
        <div className="bg-dark min-vh-100">
            <div
                className="hero-section"
                style={{
                    backgroundImage: `url(${imageUrl || "https://via.placeholder.com/1920x600?text=Film+Arka+Plan"})`,
                }}
            >
                <div className="hero-overlay">
                    <Container fluid className="h-100 d-flex align-items-center">
                        <div>
                            <h1 className="text-white fw-bold">
                                {movie.title || "Unknown Title"}
                            </h1>
                            <p className="text-white lead mb-4">
                                {movie.description ||
                                    "A brief description of this movie. Dramatic scenes, captivating stories, and much more await you!"}
                            </p>
                        </div>
                    </Container>
                </div>
            </div>

            <Container fluid className="py-4 py-md-5">
                <Row className="justify-content-center">
                    <Col xs={12} sm={10} md={4} lg={3}>
                        <Card className="movie-card shadow-sm">
                            <Card.Img
                                variant="top"
                                src={imageUrl}
                                alt={movie.title || "Movie Poster"}
                                className="movie-poster"
                            />
                        </Card>
                    </Col>
                    <Col xs={12} sm={10} md={8} lg={6}>
                        <Card className="movie-card shadow-sm">
                            <Card.Body className="p-3 p-md-4">
                                <Card.Title className="text-white fw-bold mb-3">
                                    Movie Details
                                </Card.Title>
                                <Card.Text className="text-gray">
                                    <strong>Director:</strong> {movie.director || "Bilinmiyor"} <br />
                                    <strong>Year:</strong> {movie.year || "N/A"} <br />
                                    <strong>Duration:</strong> {movie.duration || "135"} <br />
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default MovieDetail;