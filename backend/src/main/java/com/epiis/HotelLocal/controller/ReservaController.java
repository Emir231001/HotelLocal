package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.ReservaBusiness;
import com.epiis.HotelLocal.dto.request.ReservaRequest;
import com.epiis.HotelLocal.dto.response.ReservaResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reservas")
public class ReservaController {

    @Autowired
    private ReservaBusiness reservaBusiness;

    // El huésped reserva un espacio
    @PostMapping
    public ReservaResponse crear(@RequestBody ReservaRequest request) {
        return reservaBusiness.crear(request);
    }

    // Panel admin: reservas de un día. Ejemplo: /api/reservas?fecha=2026-12-10
    @GetMapping
    public List<ReservaResponse> listarPorFecha(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return reservaBusiness.listarPorFecha(fecha);
    }
    @GetMapping("/todas")
    public List<ReservaResponse> listarTodas() {
        return reservaBusiness.listarTodas();
    }

    // "Mis reservas" del huésped
    @GetMapping("/habitacion/{habitacionId}")
    public List<ReservaResponse> listarPorHabitacion(@PathVariable Integer habitacionId) {
        return reservaBusiness.listarPorHabitacion(habitacionId);
    }

    // El personal confirma la reserva
    @PutMapping("/{id}/confirmar")
    public ReservaResponse confirmar(@PathVariable Integer id) {
        return reservaBusiness.confirmar(id);
    }
}