package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.ConfiguracionBusiness;
import com.epiis.HotelLocal.entity.Configuracion;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/configuracion")
public class ConfiguracionController {

    @Autowired
    private ConfiguracionBusiness configuracionBusiness;

    // Lo leen las pantallas del huésped y el panel
    @GetMapping
    public Configuracion obtenerConfiguracion() {
        return configuracionBusiness.obtener();
    }

    // Lo edita el admin
    @PutMapping
    public Configuracion guardarConfiguracion(@RequestBody Configuracion configuracion) {
        return configuracionBusiness.guardar(configuracion);
    }
}