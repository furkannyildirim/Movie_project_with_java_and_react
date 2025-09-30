import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Button, Spinner, Alert, Row, Col } from "react-bootstrap";
import axios from "axios";
import './MovieDetail.css';

const baseURL = "/movie";

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getMovieDetails();
    }, [id]);

    const getMovieDetails = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${baseURL}/${id}`);
            setMovie(res.data);
            setError("");
        } catch (err) {
            console.error("Movie API error:", err);
            setError("Film detayları yüklenirken bir hata oluştu.");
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

    if (!movie) {
        return (
            <Container className="py-5">
                <Alert variant="warning" className="text-center">
                    Film bulunamadı.
                </Alert>
            </Container>
        );
    }

    return (
        <div className="bg-dark min-vh-100">
            {/* Hero Bölümü */}
            <div
                className="hero-section"
                style={{
                    backgroundImage: `url(${movie.imageUrl || "https://via.placeholder.com/1920x600?text=Film+Arka+Plan"})`,
                }}
            >
                <div className="hero-overlay">
                    <Container className="h-100 d-flex align-items-center">
                        <div>
                            <h1 className="text-white display-3 font-weight-bold">{movie.title}</h1>
                            <p className="text-white lead mb-4" style={{ maxWidth: "600px" }}>
                                {movie.description || "Bu film hakkında kısa bir açıklama. Dramatik sahneler, etkileyici hikayeler ve daha fazlası seni bekliyor!"}
                            </p>
                            <div className="d-flex gap-3">
                                <Button variant="danger" size="lg" className="btn-movie">
                                    ▶ Oynat
                                </Button>
                                <Button variant="secondary" size="lg" className="btn-movie">
                                    + Listeme Ekle
                                </Button>
                            </div>
                        </div>
                    </Container>
                </div>
            </div>

            {/* Detaylar Bölümü */}
            <Container className="py-5">
                <Row>
                    <Col md={4}>
                        <Card className="movie-card shadow-sm">
                            <Card.Img
                                variant="top"
                                src={movie.imageUrl || "https://via.placeholder.com/300x450?text=Film+Afişi"}
                                alt={movie.title}
                                className="movie-poster"
                            />
                        </Card>
                    </Col>
                    <Col md={8}>
                        <Card className="movie-card shadow-sm">
                            <Card.Body>
                                <Card.Title className="text-white">Film Detayları</Card.Title>
                                <Card.Text className="text-gray">
                                    <strong>Yönetmen:</strong> {movie.director || "Bilinmiyor"} <br />
                                    <strong>Yıl:</strong> {movie.year || "N/A"} <br />
                                    <strong>Tür:</strong> {movie.genre || "Bilinmiyor"} <br />
                                    <strong>Süre:</strong> {movie.duration || "N/A"} <br />
                                    <strong>Oyuncular:</strong> {movie.cast || "Bilinmiyor"} <br />
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Benzer Filmler (Opsiyonel) */}
                <h3 className="text-white mt-5 mb-4">Benzer Filmler</h3>
                <Row xs={1} md={3} lg={4} className="g-4">
                    {/* Örnek placeholder filmler */}
                    {[
                        { id: 1, title: "Örnek Film 1", imageUrl: "https://via.placeholder.com/300x450" },
                        { id: 2, title: "Örnek Film 2", imageUrl: "https://via.placeholder.com/300x450" },
                        { id: 3, title: "Örnek Film 3", imageUrl: "https://via.placeholder.com/300x450" },
                    ].map((similarMovie) => (
                        <Col key={similarMovie.id}>
                            <Card className="movie-card h-100 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={similarMovie.imageUrl}
                                    alt={similarMovie.title}
                                    className="movie-poster"
                                />
                                <Card.Body>
                                    <Card.Title className="text-white">{similarMovie.title}</Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default MovieDetail;