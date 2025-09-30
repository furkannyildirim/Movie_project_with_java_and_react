import React, { useState } from "react";
import { Container, Button, Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import inceptionImage from "../../assets/inception.jpg";
import theDarkKnight from "../../assets/theDarkKnight.jpg";
import interstellar from "../../assets/interstellar.png"

const HomePage = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);

    const handleImageClick = (movie) => {
        setSelectedMovie(movie);
    };

    const handleClosePopup = () => {
        setSelectedMovie(null);
    };

    return (
        <>
            {/* Hero Bölümü */}
            <div
                className="bg-dark text-white text-center py-5 w-100"
                style={{
                    background:
                        "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3f5')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minWidth: "100vw",
                }}
            >
                <Container fluid>
                    <h1 className="display-3 fw-bold">🎬 Welcome to MovieApp!</h1>
                    <p className="lead mt-3 fs-4">
                        Discover your favorite movies, add new ones, and manage classification.
                    </p>
                    <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
                        <Button variant="danger" size="lg" as={Link} to="/movies" className="px-4">
                            Movies
                        </Button>
                        <Button variant="success" size="lg" as={Link} to="/movie/add" className="px-4">
                           Add New Movie
                        </Button>
                        <Button variant="info" size="lg" as={Link} to="/classification/all" className="px-4">
                            Classification
                        </Button>
                        <Button variant="warning" size="lg" as={Link} to="/classification/add" className="px-4">
                            Classification add
                        </Button>
                    </div>
                </Container>
            </div>

            {/* Featured Movies */}
            <Container fluid className="py-5">
                <h2 className="text-center mb-5 fw-bold">Featured Movies</h2>
                <Row xs={1} md={3} className="g-4">
                    {[
                        {
                            id: 1,
                            title: "Inception",
                            year: 2010,
                            genre: "Science Fiction",
                            img: inceptionImage,
                            director: "Christopher Nolan",
                            summary:
                                "A thief who possesses the ability to steal secrets from within dreams is tasked with planting an idea into a CEO’s mind on a dangerous mission.",
                        },
                        {
                            id: 2,
                            title: "The Dark Knight",
                            year: 2008,
                            genre: "Action",
                            img: theDarkKnight,
                            director: "Christopher Nolan",
                            summary:
                                "As the anarchist criminal known as the Joker plunges Gotham into chaos, Batman must confront his own moral limits to stop him.",
                        },
                        {
                            id: 3,
                            title: "Interstellar",
                            year: 2014,
                            genre: "Adventure",
                            img: interstellar,
                            director: "Christopher Nolan",
                            summary:
                                "As humanity faces extinction, a group of astronauts travel through a wormhole in search of a new habitable planet in the depths of space.",
                        },
                    ].map((movie) => (
                        <Col key={movie.id}>
                            <Card className="shadow-sm h-100 border-0">
                                <Card.Img
                                    variant="top"
                                    src={movie.img}
                                    alt={`${movie.title} Poster`}
                                    style={{ height: "400px", objectFit: "cover", cursor: "pointer" }}
                                    onClick={() => handleImageClick(movie)}
                                />
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="fw-bold">{movie.title}</Card.Title>
                                    <Card.Text>{movie.year} | {movie.genre}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Pop-up */}
            {selectedMovie && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.8)",
                        backdropFilter: "blur(5px)",
                        zIndex: 1050,
                    }}
                >
                    <div
                        className="bg-white rounded-3 shadow-lg p-4"
                        style={{
                            maxWidth: "800px",
                            width: "90%",
                            transform: "scale(0.8)",
                            animation: "popIn 0.3s ease-out forwards",
                        }}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className="fw-bold">{selectedMovie.title}</h3>
                            <Button variant="link" className="text-dark" onClick={handleClosePopup}>
                                ✕
                            </Button>
                        </div>
                        <Row>
                            <Col md={5}>
                                <img
                                    src={selectedMovie.img}
                                    alt={`${selectedMovie.title} Poster`}
                                    className="img-fluid rounded"
                                    style={{ maxHeight: "400px", objectFit: "cover" }}
                                />
                            </Col>
                            <Col md={7}>
                                <h5 className="fw-bold">Yönetmen</h5>
                                <p>{selectedMovie.director}</p>
                                <h5 className="fw-bold">Özet</h5>
                                <p>{selectedMovie.summary}</p>
                                <p>
                                    <strong>Yıl:</strong> {selectedMovie.year}
                                </p>
                                <p>
                                    <strong>Tür:</strong> {selectedMovie.genre}
                                </p>
                            </Col>
                        </Row>
                    </div>
                </div>
            )}

            {/* Pop-up Animasyonu için CSS */}
            <style jsx={true}>{`
                @keyframes popIn {
                    from {
                        transform: scale(0.8);
                        opacity: 0;
                    }
                    to {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
            `}</style>
        </>
    );
};

export default HomePage;