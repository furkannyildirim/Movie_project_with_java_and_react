import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MainNavbar from "./components/Navbar/MainNavbar";
import HomePage from "./components/Home/HomePage";
import MovieAddForm from "./components/Movie/MovieAddForm";
import MovieList from "./components/Movie/MovieList";
import MovieDetail from "./components/Movie/MovieDetail";

function App() {
    return (
        <Router>
            <MainNavbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/add" element={<MovieAddForm />} />
                <Route path="/movies" element={<MovieList />} />
                <Route path="/detail" element={<MovieDetail />} />
            </Routes>
        </Router>
    );
}

export default App;
