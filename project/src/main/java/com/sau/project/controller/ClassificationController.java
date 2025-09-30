package com.sau.project.controller;

import com.sau.project.Model.Classification;
import com.sau.project.repository.ClassificationRepository;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.ResourceUtils;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.List;
import java.util.Optional;


@RestController
@RequestMapping("/classification")
public class ClassificationController {
    private final ClassificationRepository classificationRepository;

    public ClassificationController(ClassificationRepository classificationRepository) {
        this.classificationRepository = classificationRepository;
    }

    @GetMapping("/all")
    public ResponseEntity<List<Classification>> getAllClassifications() {
        List<Classification> classifications = classificationRepository.findAll();
        return new ResponseEntity<>(classifications, HttpStatus.OK);
    }


    @GetMapping("/get/{id}")
    public ResponseEntity<Classification> getClassificationById(@PathVariable("id") Long id) {
        Optional<Classification> classification = classificationRepository.findById(id);
        return classification.isPresent()
                ? new ResponseEntity<>(classification.get(), HttpStatus.OK)
                : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/add")
    public ResponseEntity<Classification> addClassification(@RequestBody Classification classification) {
        return new ResponseEntity<>(classificationRepository.save(classification), HttpStatus.CREATED);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Classification> updateClassification(@PathVariable("id") Long id, @RequestBody Classification updatedClassification) {
        Optional<Classification> existingClassification = classificationRepository.findById(id);
        if (existingClassification.isPresent()) {
            updatedClassification.setId(id);
            return new ResponseEntity<>(classificationRepository.save(updatedClassification), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Classification> deleteClassification(@PathVariable("id") Long id) {
        Optional<Classification> classification = classificationRepository.findById(id);
        if (classification.isPresent()) {
            classificationRepository.delete(classification.get());
            return new ResponseEntity<>(classification.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}