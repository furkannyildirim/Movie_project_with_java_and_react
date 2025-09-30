import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MainNavbar from "./components/Navbar/Navbar.jsx";
import HomePage from "./components/Home/HomePage.jsx";
import MovieAddForm from "./components/Movie/MovieAddForm.jsx";
import MovieList from "./components/Movie/MovieList.jsx";
import MovieDetail from "./components/Movie/MovieDetail.jsx";
import ClassificationList from "./components/Classification/ClassificationList.jsx";
import ClassificationForm from "./components/Classification/ClassificationForm.jsx";
import ErrorComponent from "./components/ErrorComponent.jsx";
import About from "./components/About.jsx";

function App() {
    return (
        <Router>
            <MainNavbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/movie/add" element={<MovieAddForm />} />
                <Route path="/movies" element={<MovieList />} />
                <Route path="/movie/:id" element={<MovieDetail />} />
                <Route path="/classification/all" element={<ClassificationList/>}/>
                <Route path="/classification/add" element={<ClassificationForm/>}/>
                <Route path="*" element={<ErrorComponent error={"Böyle bir path yok"} status={500} message={"Server Error"} />}/>
                <Route path="/about" element={<About />} />
            </Routes>
        </Router>
    );
}

export default App;
