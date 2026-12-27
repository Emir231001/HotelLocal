package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.DetallePedido;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DetallePedidoRepository extends JpaRepository<DetallePedido, Integer> {

    // Los productos de un pedido
    List<DetallePedido> findByPedidoId(Integer pedidoId);
}