package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Reserva;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface ReservaRepository extends JpaRepository<Reserva, Integer> {

    List<Reserva> findByHabitacionIdOrderByFechaDescHoraInicioDesc(Integer habitacionId);

    List<Reserva> findByFechaOrderByHoraInicio(LocalDate fecha);

    List<Reserva> findAllByOrderByFechaAscHoraInicioAsc();

    long countByFechaAndEstadoNot(LocalDate fecha, String estado);

    @Query("SELECT COUNT(r) FROM Reserva r " +
           "WHERE r.espacio.id = :espacioId " +
           "AND r.fecha = :fecha " +
           "AND r.estado <> 'CANCELADA' " +
           "AND r.horaInicio < :horaFin " +
           "AND r.horaFin > :horaInicio")
    long contarCruces(@Param("espacioId") Integer espacioId,
                      @Param("fecha") LocalDate fecha,
                      @Param("horaInicio") LocalTime horaInicio,
                      @Param("horaFin") LocalTime horaFin);
}