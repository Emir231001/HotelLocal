package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.HabitacionBusiness;
import com.epiis.HotelLocal.entity.Habitacion;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/habitaciones")
public class HabitacionController {

    @Autowired
    private HabitacionBusiness habitacionBusiness;

    @GetMapping
    public List<Habitacion> listar() {
        return habitacionBusiness.listar();
    }

    @GetMapping("/qr/{codigoQr}")
    public Habitacion buscarPorQr(@PathVariable String codigoQr) {
        return habitacionBusiness.buscarPorQr(codigoQr);
    }

 // Solo un usuario con rol ADMIN puede crear habitaciones nuevas
    @PostMapping
    public Habitacion crear(
            @RequestHeader(value = "X-User-Rol", required = false) String rol,
            @RequestBody Habitacion habitacion) {
        if (rol != null && !rol.isBlank() && !"ADMIN".equalsIgnoreCase(rol)) {
            throw new RuntimeException("Solo el administrador puede agregar habitaciones");
        }
        return habitacionBusiness.crear(habitacion);
    }

    // Ejemplo: /api/habitaciones/1/estado?estado=OCUPADA&fechaIngreso=2026-12-17&fechaSalida=2026-12-19
    @PutMapping("/{id}/estado")
    public Habitacion cambiarEstado(
            @PathVariable Integer id,
            @RequestParam String estado,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaIngreso,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaSalida,
            @RequestParam(required = false) String nombreHuesped,
            @RequestParam(required = false) String dni) {
        return habitacionBusiness.cambiarEstado(id, estado, fechaIngreso, fechaSalida, nombreHuesped, dni);
    }
}