import React from "react";
import { Container, Button, Card, Row, Col } from "react-bootstrap";
import { Link } from 'react-router-dom';
const HomePage = () => {
    return (
        <>
            {/* Hero Bölümü */}
            <div className="bg-dark text-white text-center py-5">
                <Container>
                    <h1 className="display-4">🎬 MovieApp'e Hoş Geldin!</h1>
                    <p className="lead mt-3">
                        En sevdiğin filmleri keşfet, yeni filmler ekle ve kategorileri yönet.
                    </p>
                    <div className="mt-4 d-flex justify-content-center gap-3">
                        <Button variant="danger" size="lg" href="/movies">Filmleri Gör</Button>
                        <Button as={Link} to="/add" variant="success">Yeni Film Ekle</Button>
                        <Button variant="warning" size="lg" href="/categories">Kategoriler</Button>
                        <Button variant="info" href="/classifications">Eşleştirmeler</Button>
                    </div>
                </Container>
            </div>

            {/* Öne Çıkan Kartlar */}
            <Container className="py-5">
                <h2 className="text-center mb-4">Öne Çıkan Filmler</h2>
                <Row>
                    <Col md={4}>
                        <Card className="shadow-sm">
                            <Card.Img
                                variant="top"
                                src="https://via.placeholder.com/300x450"
                                alt="Film Poster"
                            />
                            <Card.Body>
                                <Card.Title>Film Adı</Card.Title>
                                <Card.Text>2023 | Aksiyon</Card.Text>
                                <Button variant="primary" href="/movie/1">
                                    Detaylar
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    {/* Daha fazla <Col> ile film kartı eklenebilir */}
                </Row>
            </Container>
        </>
    );
};

export default HomePage;
