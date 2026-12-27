package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Integer> {

    // Solo los productos que se pueden pedir (la carta del huésped)
    List<Producto> findByDisponibleTrue();
    List<Producto> findByServicioIdAndDisponibleTrue(Integer servicioId);
}