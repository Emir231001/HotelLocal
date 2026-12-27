package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.ProductoBusiness;
import com.epiis.HotelLocal.entity.Producto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoBusiness productoBusiness;

    // Carta del huésped
    @GetMapping("/disponibles")
    public List<Producto> listarDisponibles() {
        return productoBusiness.listarDisponibles();
    }

    // Lista completa para el panel admin
    @GetMapping
    public List<Producto> listar() {
        return productoBusiness.listar();
    }

    @PostMapping
    public Producto guardar(@RequestBody Producto producto) {
        return productoBusiness.guardar(producto);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        productoBusiness.eliminar(id);
    }
    @GetMapping("/servicio/{servicioId}")
    public List<Producto> listarProductosPorServicio(@PathVariable Integer servicioId) {
        return productoBusiness.listarPorServicio(servicioId);
    }
}