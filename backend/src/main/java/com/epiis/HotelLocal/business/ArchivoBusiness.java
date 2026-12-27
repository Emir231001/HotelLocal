package com.epiis.HotelLocal.business;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class ArchivoBusiness {

    // Carpeta "uploads" dentro del proyecto
    private final Path carpeta = Paths.get("uploads").toAbsolutePath();

    // Guarda la imagen y devuelve el nombre con el que quedó guardada
    public String guardar(MultipartFile archivo) {
        if (archivo.isEmpty()) {
            throw new RuntimeException("No se envió ningún archivo");
        }

        // Solo se aceptan imágenes; la extensión la decidimos nosotros
        String tipo = archivo.getContentType();
        String extension;
        if ("image/jpeg".equals(tipo)) {
            extension = ".jpg";
        } else if ("image/png".equals(tipo)) {
            extension = ".png";
        } else if ("image/webp".equals(tipo)) {
            extension = ".webp";
        } else {
            throw new RuntimeException("Solo se permiten imágenes JPG, PNG o WEBP");
        }

        // Nombre único para que dos fotos nunca se pisen
        String nombre = UUID.randomUUID() + extension;

        try {
            Files.createDirectories(carpeta);
            Files.copy(archivo.getInputStream(), carpeta.resolve(nombre));
        } catch (IOException e) {
            throw new RuntimeException("No se pudo guardar la imagen");
        }

        return nombre;
    }
}