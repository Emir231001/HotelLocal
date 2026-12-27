package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.ServicioBusiness;
import com.epiis.HotelLocal.entity.Servicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/servicios")
public class ServicioController {

    @Autowired
    private ServicioBusiness servicioBusiness;

    // Tarjetas del inicio del huésped
    @GetMapping
    public List<Servicio> listarServiciosActivos() {
        return servicioBusiness.listarActivos();
    }

    // Lista completa para el panel admin
    @GetMapping("/todos")
    public List<Servicio> listarTodosLosServicios() {
        return servicioBusiness.listarTodos();
    }

    @PostMapping
    public Servicio guardarServicio(@RequestBody Servicio servicio) {
        return servicioBusiness.guardar(servicio);
    }

    @DeleteMapping("/{id}")
    public void eliminarServicio(@PathVariable Integer id) {
        servicioBusiness.eliminar(id);
    }
}