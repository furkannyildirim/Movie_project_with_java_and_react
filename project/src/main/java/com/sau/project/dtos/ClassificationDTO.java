package com.sau.project.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ClassificationDTO {
    private long id;
    private LocalDateTime classificationDate;
    private Long movieId;
    private Long categoryId;
}
