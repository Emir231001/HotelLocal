package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.SolicitudBusiness;
import com.epiis.HotelLocal.dto.request.SolicitudRequest;
import com.epiis.HotelLocal.dto.response.SolicitudResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/solicitudes")
public class SolicitudController {

    @Autowired
    private SolicitudBusiness solicitudBusiness;

    // El huésped envía una solicitud
    @PostMapping
    public SolicitudResponse crearSolicitud(@RequestBody SolicitudRequest request) {
        return solicitudBusiness.crear(request);
    }

    // Panel admin
    @GetMapping
    public List<SolicitudResponse> listarSolicitudes() {
        return solicitudBusiness.listarTodas();
    }

    // "Mis solicitudes" del huésped
    @GetMapping("/habitacion/{habitacionId}")
    public List<SolicitudResponse> listarSolicitudesPorHabitacion(@PathVariable Integer habitacionId) {
        return solicitudBusiness.listarPorHabitacion(habitacionId);
    }

    // El personal la marca como atendida
    @PutMapping("/{id}/atender")
    public SolicitudResponse atenderSolicitud(@PathVariable Integer id) {
        return solicitudBusiness.atender(id);
    }
}