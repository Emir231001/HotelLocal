package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Producto;
import com.epiis.HotelLocal.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductoBusiness {

    @Autowired
    private ProductoRepository productoRepository;

    public List<Producto> listarDisponibles() {
        return productoRepository.findByDisponibleTrue();
    }

    public List<Producto> listar() {
        return productoRepository.findAll();
    }

    public Producto guardar(Producto producto) {
        if (producto.getNombre() == null || producto.getNombre().isBlank()) {
            throw new RuntimeException("El producto necesita un nombre");
        }
        if (producto.getPrecio() == null || producto.getPrecio().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("El precio debe ser mayor a 0");
        }
        if (producto.getServicio() == null || producto.getServicio().getId() == null) {
            throw new RuntimeException("El producto debe pertenecer a un servicio");
        }
        if (producto.getDisponible() == null) {
            producto.setDisponible(true);
        }
        return productoRepository.save(producto);
    }

    public void eliminar(Integer id) {
        productoRepository.deleteById(id);
    }

    public List<Producto> listarPorServicio(Integer servicioId) {
        return productoRepository.findByServicioIdAndDisponibleTrue(servicioId);
    }
}