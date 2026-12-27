package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.ArchivoBusiness;
import com.epiis.HotelLocal.dto.response.ArchivoResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/archivos")
public class ArchivoController {

    @Autowired
    private ArchivoBusiness archivoBusiness;

    // El admin sube una imagen y recibe el nombre con el que se guardó
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ArchivoResponse subir(@RequestParam("archivo") MultipartFile archivo) {
        ArchivoResponse response = new ArchivoResponse();
        response.setNombre(archivoBusiness.guardar(archivo));
        return response;
    }
}