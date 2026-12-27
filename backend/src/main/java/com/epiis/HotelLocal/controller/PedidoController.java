package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.PedidoBusiness;
import com.epiis.HotelLocal.dto.request.PedidoRequest;
import com.epiis.HotelLocal.dto.response.PedidoResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    @Autowired
    private PedidoBusiness pedidoBusiness;

    // El huésped crea su pedido
    @PostMapping
    public PedidoResponse crear(@RequestBody PedidoRequest request) {
        return pedidoBusiness.crear(request);
    }

    // Panel admin
    @GetMapping
    public List<PedidoResponse> listarTodos() {
        return pedidoBusiness.listarTodos();
    }

    // "Mis pedidos" del huésped
    @GetMapping("/habitacion/{habitacionId}")
    public List<PedidoResponse> listarPorHabitacion(@PathVariable Integer habitacionId) {
        return pedidoBusiness.listarPorHabitacion(habitacionId);
    }

    // El personal cambia el estado: PENDIENTE, EN_PREPARACION o ENTREGADO
    @PutMapping("/{id}/estado")
    public PedidoResponse cambiarEstado(@PathVariable Integer id,
                                        @RequestParam String estado) {
        return pedidoBusiness.cambiarEstado(id, estado);
    }
}