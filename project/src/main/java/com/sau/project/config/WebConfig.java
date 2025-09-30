package com.sau.project.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    // CORS ayarları
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")  // Tüm endpoint'lere izin
                .allowedOrigins("http://localhost:3000", "http://localhost:5173", "http://localhost:3001") // React URL’leri
                .allowedMethods("GET", "POST", "PUT", "DELETE"); // İzin verilen metodlar
    }

    // Statik dosya (uploads klasörü) servisi
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Yüklenen dosyaların /uploads/ yolundan erişilmesi için
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:src/main/resources/static/uploads/"); // uploads klasöründen dosya servisi
    }
}
