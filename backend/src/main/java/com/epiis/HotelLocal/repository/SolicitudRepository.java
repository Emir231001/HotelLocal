package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SolicitudRepository extends JpaRepository<Solicitud, Integer> {

    List<Solicitud> findByHabitacionId(Integer habitacionId);

    // Las más recientes primero (panel admin)
    List<Solicitud> findAllByOrderByFechaDesc();
 // Cuenta solicitudes pendientes de una habitación específica
    long countByHabitacionIdAndEstado(Integer habitacionId, String estado);
}