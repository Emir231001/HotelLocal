package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Habitacion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface HabitacionRepository extends JpaRepository<Habitacion, Integer> {

    Optional<Habitacion> findByCodigoQr(String codigoQr);

    Optional<Habitacion> findByNumero(String numero);

    List<Habitacion> findAllByOrderByNumeroAsc();

    boolean existsByNumero(String numero);

    long countByEstado(String estado);
}