package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.EspacioBusiness;
import com.epiis.HotelLocal.entity.Espacio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/espacios")
public class EspacioController {

    @Autowired
    private EspacioBusiness espacioBusiness;

    @GetMapping
    public List<Espacio> listar() {
        return espacioBusiness.listar();
    }

    @PostMapping
    public Espacio guardar(@RequestBody Espacio espacio) {
        return espacioBusiness.guardar(espacio);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        espacioBusiness.eliminar(id);
    }
}