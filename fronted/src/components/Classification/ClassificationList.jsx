import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Row, Col, Spinner, Alert,Button } from "react-bootstrap";
import axios from "axios";
import './ClassificationList.css';

const CategoryMovieList = () => {
    const [categories, setCategories] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // 1. Tüm sınıflandırmaları al
            const classificationRes = await axios.get("http://localhost:8080/classification/all");
            const classifications = classificationRes.data;

            // 2. Benzersiz categoryId'leri ve movieId'leri topla
            const categoryIds = [...new Set(classifications.map(c => c.categoryId))];
            const movieIds = [...new Set(classifications.map(c => c.movieId))];

            // 3. Kategorileri al
            const categoryPromises = categoryIds.map(id =>
                axios.get(`http://localhost:8080/category/get/${id}`)
            );


            const categoryResponses = await Promise.all(categoryPromises);
            const categoryMap = categoryResponses.reduce((acc, res) => {
                acc[res.data.id] = res.data.name;
                return acc;
            }, {});

            console.log(categoryResponses);



            // 4. Filmleri al
            const moviePromises = movieIds.map(id =>
                axios.get(`http://localhost:8080/movie/get/${id}`)
            );
            console.log(moviePromises);
            const movieResponses = await Promise.all(moviePromises);
            const movieMap = movieResponses.reduce((acc, res) => {
                acc[res.data.id] = res.data;
                return acc;
            }, {});

            console.log(movieResponses);

            // 5. Kategorilere göre filmleri grupla
            const groupedByCategory = classifications.reduce((acc, classification) => {
                const categoryName = categoryMap[classification.categoryId] || "Bilinmeyen Kategori";
                const movie = movieMap[classification.movieId];
                if (!movie) return acc; // Film yoksa atla
                if (!acc[categoryName]) {
                    acc[categoryName] = [];
                }
                acc[categoryName].push({
                    id: movie.id,
                    title: movie.title,
                    director: movie.director || "Bilinmiyor",
                    year: movie.year || "N/A",
                    imageUrl: movie.imageUrl || "https://via.placeholder.com/300x450?text=Film+Afişi",
                });
                return acc;
            }, {});

            setCategories(groupedByCategory);
            setError("");
        } catch (err) {
            console.error("Data fetch error:", err);
            setError("Kategoriler veya filmler yüklenirken bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center w-100">
                <Spinner animation="border" variant="danger" />
            </div>
        );
    }

    if (error) {
        return (
            <Container fluid className="py-5">
                <Alert variant="danger" className="text-center rounded-3">
                    {error}
                </Alert>
            </Container>
        );
    }


    if (Object.keys(categories).length === 0) {
        return (
            <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <Container fluid className="py-4 py-md-5">
                    <Row className="justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6}>
                            <Card className="no-movies-card shadow-sm text-center">
                                <Card.Body className="p-4 p-md-5">
                                    <h2 className="text-white fw-bold mb-3">
                                        Henüz classification yok
                                    </h2>
                                    <p className="text-gray mb-4">
                                       öncelikle filmleri ve kategorileri eşleştirin.
                                    </p>
                                    <Button
                                        variant="danger"
                                        as={Link}
                                        to="/classification/add"
                                        className="btn-add-movie rounded-pill px-4"
                                    >
                                        Add Classification
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>);
    }

    return (
        <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center">
            <Container fluid className="py-5">
                <h1
                    className="text-white text-center mb-5 fw-bold"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                    <span className="me-2">🎬</span> Movies by Category
                </h1>
                {Object.entries(categories).map(([categoryName, movies]) => (
                    <div key={categoryName} className="mb-5">
                        <h2
                            className="text-white mb-4 fw-bold"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            {categoryName}
                        </h2>
                        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                            {movies.map((movie) => (
                                <Col key={movie.id}>
                                    <Card
                                        className="movie-card h-100 shadow-sm"
                                        style={{ borderRadius: "15px", overflow: "hidden" }}
                                    >
                                        <Card.Img
                                            variant="top"
                                            src={`http://localhost:8080${movie.imageUrl}`}
                                            alt={movie.title}
                                            className="movie-poster"
                                        />
                                        <Card.Body className="d-flex flex-column p-4">
                                            <Card.Title
                                                className="text-white fw-bold mb-2"
                                                style={{
                                                    fontFamily: "'Poppins', sans-serif",
                                                    fontSize: "1.25rem",
                                                }}
                                            >
                                                {movie.title}
                                            </Card.Title>
                                            <Card.Text
                                                className="text-gray"
                                                style={{ fontFamily: "'Roboto', sans-serif" }}
                                            >
                                                <strong>Yönetmen:</strong> {movie.director} <br />
                                                <strong>Yıl:</strong> {movie.year}
                                            </Card.Text>
                                            <Button
                                                variant="danger"
                                                className="mt-auto btn-movie rounded-pill"
                                                as={Link}
                                                to={`/movie/${movie.id}`}
                                                style={{ fontFamily: "'Roboto', sans-serif" }}
                                            >
                                                Detaylar
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                ))}
            </Container>
        </div>
    );
};

export default CategoryMovieList;