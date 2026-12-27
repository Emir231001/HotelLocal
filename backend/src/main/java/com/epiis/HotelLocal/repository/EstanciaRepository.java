package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Estancia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EstanciaRepository extends JpaRepository<Estancia, Integer> {
    List<Estancia> findAllByOrderByIdDesc();
    Optional<Estancia> findFirstByHabitacionIdAndEstadoOrderByIdDesc(Integer habitacionId, String estado);
}