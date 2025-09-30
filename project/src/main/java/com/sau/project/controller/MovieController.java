package com.sau.project.controller;

import com.sau.project.Model.Movie;
import com.sau.project.repository.MovieRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Optional;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.io.IOException;

@RestController
@RequestMapping("/movie")
public class MovieController {
    private final MovieRepository movieRepository;

    public MovieController(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    @GetMapping("/all")
    public ResponseEntity<List<Movie>> getAllMovies() {
        List<Movie> movies = movieRepository.findAll();
        return new ResponseEntity<>(movies, HttpStatus.OK);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable("id") Long id) {
        Optional<Movie> movie = movieRepository.findById(id);
        return movie.isPresent()
                ? new ResponseEntity<>(movie.get(), HttpStatus.OK)
                : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/add")
    public ResponseEntity<Movie> addMovie(@RequestParam("title") String title,
                                          @RequestParam("director") String director,
                                          @RequestParam("year") int year,
                                          @RequestParam(value = "image", required = false) MultipartFile image) {
        try {
            Movie movie = new Movie();
            movie.setTitle(title);
            movie.setDirector(director);
            movie.setYear(year);

            // Dosya kaydetme işlemi
            if (image != null && !image.isEmpty()) {
                // Dosya yükleme yolu
                String uploadDir = "src/main/resources/static/uploads/";
                // Dosya adı
                String fileName = image.getOriginalFilename();
                Path targetLocation = Path.of(uploadDir + fileName);

                // Dosyayı yükle
                Files.copy(image.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
                // Film verisine URL'yi kaydet
                movie.setImageUrl("/uploads/" + fileName);
            }

            // Film objesini veritabanına kaydet
            movieRepository.save(movie);

            return new ResponseEntity<>(movie, HttpStatus.CREATED);
        } catch (IOException e) {
            // Dosya kaydetme hatası
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Movie> deleteMovie(@PathVariable("id") Long id) {
        Optional<Movie> movie = movieRepository.findById(id);
        if (movie.isPresent()) {
            movieRepository.delete(movie.get());
            return new ResponseEntity<>(movie.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}