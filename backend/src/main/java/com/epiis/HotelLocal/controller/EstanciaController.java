package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.entity.Estancia;
import com.epiis.HotelLocal.repository.EstanciaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/estancias")
public class EstanciaController {

    @Autowired
    private EstanciaRepository estanciaRepository;

    @GetMapping
    public List<Estancia> listar() {
        return estanciaRepository.findAllByOrderByIdDesc();
    }
}