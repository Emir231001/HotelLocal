package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Servicio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServicioRepository extends JpaRepository<Servicio, Integer> {

    // Los que ve el huésped en el inicio
    List<Servicio> findByActivoTrueOrderById();

    // Lista completa para el admin
    List<Servicio> findAllByOrderById();
}