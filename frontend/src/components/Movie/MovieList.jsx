import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Row, Col, Spinner, Alert, Button } from "react-bootstrap";
import axios from "axios";
import './MovieList.css';
import ErrorComponent from "../ErrorComponent.jsx";

const MovieList = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pdfMessage, setPdfMessage] = useState("");
    const [pdfError, setPdfError] = useState("");

    useEffect(() => {
        getAllMovies();
    }, []);

    const getAllMovies = async () => {
        try {
            setLoading(true);
            const res = await axios.get("http://localhost:8080/movie/all");
            setMovies(res.data);
            console.log(res.data); // Logs the API response directly
            setError("");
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

    const generatePdf = async () => {
        try {
            setPdfMessage("");
            setPdfError("");
            const res = await axios.get("http://localhost:8080/movie/pdf", {
                responseType: "blob",
            });

            const pdfBlob = new Blob([res.data], { type: "application/pdf" });
            const pdfUrl = window.URL.createObjectURL(pdfBlob);
            window.open(pdfUrl, "_blank");

            setPdfMessage("PDF oluşturuldu ve açılıyor!");
        } catch (err) {
            console.error("PDF generation error:", err);
            setPdfError("PDF oluşturulurken bir hata oluştu.");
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
            <ErrorComponent
                status={error.status}
                error={error.error}
                message={error.message}
            />
        );
    }

    if (movies.length === 0) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <Container fluid className="py-4 py-md-5">
                    <Row className="justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6}>
                            <Card className="no-movies-card shadow-sm text-center">
                                <Card.Body className="p-4 p-md-5">
                                    <h2 className="text-white fw-bold mb-3">
                                        🎥 No Movies Yet
                                    </h2>
                                    <p className="text-gray mb-4">
                                        Your movie collection looks empty. Start adding new movies to enrich your cinematic world!
                                    </p>
                                    <Button
                                        variant="danger"
                                        as={Link}
                                        to="/movie/add"
                                        className="btn-add-movie rounded-pill px-4"
                                    >
                                       Add New Movie
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        );
    }

    return (
        <div className="bg-dark min-vh-100">
            <Container fluid className="py-4 py-md-5">
                <h2 className="text-white text-center mb-4 fw-bold">
                    <span className="me-2">🎬</span> Movie Collection
                </h2>
                <div className="d-flex justify-content-end mb-4">
                    <Button
                        variant="danger"
                        className="btn-pdf rounded-pill px-4"
                        onClick={generatePdf}
                    >
                        📄 Generate PDF
                    </Button>
                </div>
                {pdfMessage && (
                    <Alert variant="success" className="rounded-3 mb-4">
                        {pdfMessage}
                    </Alert>
                )}
                {pdfError && (
                    <Alert variant="danger" className="rounded-3 mb-4">
                        {pdfError}
                    </Alert>
                )}
                <Row xs={1} sm={2} md={3} lg={4} className="g-3 g-md-4 justify-content-center">
                    {movies.map((movie) => (
                        <Col key={movie.id}>
                            <Card className="movie-card h-100 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={
                                        movie.imageUrl
                                            ? movie.imageUrl.startsWith('http')
                                                ? movie.imageUrl
                                                : `http://localhost:8080${movie.imageUrl}`
                                            : "https://via.placeholder.com/300x450?text=Film+Poster"
                                    }
                                    alt={movie.title}
                                    className="movie-poster"
                                />
                                <Card.Body className="d-flex flex-column p-3 p-md-4">
                                    <Card.Title className="text-white fw-bold mb-2">
                                        {movie.title}
                                    </Card.Title>
                                    <Card.Text className="text-gray">
                                        <strong>Director:</strong> {movie.director || "Bilinmiyor"} <br />
                                        <strong>Year:</strong> {movie.year || "N/A"}
                                    </Card.Text>
                                    <Button
                                        variant="danger"
                                        className="mt-auto btn-movie rounded-pill"
                                        as={Link}
                                        to={`/movie/${movie.id}`}
                                    >
                                        Detail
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