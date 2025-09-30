package com.sau.project.exceptions;

public class ErrorMessages {

    // Genel hata mesajları
    public static final String INTERNAL_SERVER_ERROR = "Sunucu hatası oluştu";
    public static final String BAD_REQUEST = "Geçersiz istek";

    // Parametre hataları
    public static final String MISSING_PARAMETER = "Zorunlu parametre eksik: %s";
    public static final String INVALID_FORMAT = "Geçersiz veri formatı: %s için %s tipinde değer bekleniyor";
    public static final String INVALID_DATE_FORMAT = "Geçersiz tarih formatı! ISO formatında olmalı (örn: 2025-05-19T10:00:00)";

    // Varlık hataları
    public static final String RESOURCE_ALREADY_EXISTS = "Kaynak zaten mevcut: %s";
    public static final String RESOURCE_NOT_FOUND = "Kaynak bulunamadı: %s";
    public static final String MOVIE_NOT_FOUND = "Film bulunamadı: %s";
    public static final String CATEGORY_NOT_FOUND = "Kategori bulunamadı: %s";

    // Validasyon hataları
    public static final String CONSTRAINT_VIOLATION = "Veri kısıtlaması ihlali: %s";
    public static final String VALIDATION_ERROR = "Validasyon hatası: %s";
}