package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Integer> {

    List<Pedido> findByHabitacionIdOrderByFechaDesc(Integer habitacionId);

    List<Pedido> findAllByOrderByFechaDesc();

    long countByEstadoNot(String estado);
    
 // Cuenta pedidos activos (no entregados) de una habitación específica
    long countByHabitacionIdAndEstadoNot(Integer habitacionId, String estado);

    @Query("SELECT SUM(p.total) FROM Pedido p WHERE p.fecha >= :inicio AND p.fecha < :fin")
    BigDecimal sumarIngresosEntre(@Param("inicio") LocalDateTime inicio,
                                  @Param("fin") LocalDateTime fin);
}