import React from 'react';
import { NavLink } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';

const MainNavbar = () => {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
            <Container>
                <Navbar.Brand href="/">🎬 MovieApp</Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar-nav" />
                <Navbar.Collapse id="main-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={NavLink} to="/">Ana Sayfa</Nav.Link>
                        <Nav.Link as={NavLink} to="/movies">Filmler</Nav.Link>
                        <Nav.Link as={NavLink} to="/categories">Kategoriler</Nav.Link>
                        <Nav.Link as={NavLink} to="/add">Ekle</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default MainNavbar;
