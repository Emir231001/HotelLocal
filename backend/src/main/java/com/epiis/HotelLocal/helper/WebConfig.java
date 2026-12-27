package com.epiis.HotelLocal.helper;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String ruta = Paths.get("uploads").toAbsolutePath().toUri().toString();
        // La ruta debe terminar en "/" para que Spring la trate como carpeta
        if (!ruta.endsWith("/")) {
            ruta = ruta + "/";
        }
        registry.addResourceHandler("/uploads/**").addResourceLocations(ruta);
    }
}