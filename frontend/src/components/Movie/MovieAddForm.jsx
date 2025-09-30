import { useState } from "react";
import { Button, Card, Container, Form, Modal } from "react-bootstrap";
import axios from "axios";
import './MovieAddForm.css';

const baseURL = "/movie/add"; // sabit URL kullandık

const MovieAddForm = () => {
    const [show, setShow] = useState(true);
    const handleClose = () => setShow(false);

    const [formData, setFormData] = useState({
        title: "",
        director: "",
        year: "",
        imageFile: null,
    });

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
            alert("Lütfen tüm alanları doldurun!");
            return;
        }

        try {
            // FormData objesi oluşturuyoruz dosya için
            const data = new FormData();
            data.append("title", formData.title);
            data.append("director", formData.director);
            data.append("year", formData.year);
            if (formData.imageFile) {
                data.append("imageFile", formData.imageFile);
            }

            await axios.post(baseURL, data, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            alert("Film başarıyla eklendi!");
            handleClose();
            setFormData({ title: "", director: "", year: "", imageFile: null });
        } catch (err) {
            console.error("Hata:", err);
            alert("Bir hata oluştu.");
        }
    };

    return (
        <>
            <Modal show={show} onHide={handleClose} centered backdrop="static" keyboard={false}>
                <Modal.Header closeButton>
                    <Modal.Title>🎬 Yeni Film Ekle</Modal.Title>
                </Modal.Header>
                <Modal.Body className="bg-dark text-white">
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
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formYear">
                            <Form.Label>Yıl</Form.Label>
                            <Form.Control
                                type="number" // Sayısal giriş için number tipi kullanıyoruz
                                placeholder="2024"
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                required
                                min="1900" // Minimum değer 1900, daha mantıklı bir tarih aralığı
                                max="2100" // Maksimum değer 2100
                            />
                        </Form.Group>

                        <Form.Group controlId="formFile" className="mb-4">
                            <Form.Label>Film Posteri Seç (Dosyadan)</Form.Label>
                            <Form.Control
                                type="file"
                                accept="image/*"
                                name="imageFile"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <div className="submit-btn-wrapper">
                            <Button variant="success" type="submit" size="lg">
                                ➕ Ekle
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default MovieAddForm;
