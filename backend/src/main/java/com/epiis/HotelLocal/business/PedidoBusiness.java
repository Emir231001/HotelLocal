package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.dto.request.ItemPedidoRequest;
import com.epiis.HotelLocal.dto.request.PedidoRequest;
import com.epiis.HotelLocal.dto.response.DetallePedidoResponse;
import com.epiis.HotelLocal.dto.response.PedidoResponse;
import com.epiis.HotelLocal.entity.DetallePedido;
import com.epiis.HotelLocal.entity.Habitacion;
import com.epiis.HotelLocal.entity.Pedido;
import com.epiis.HotelLocal.entity.Producto;
import com.epiis.HotelLocal.repository.DetallePedidoRepository;
import com.epiis.HotelLocal.repository.HabitacionRepository;
import com.epiis.HotelLocal.repository.PedidoRepository;
import com.epiis.HotelLocal.repository.ProductoRepository;
import com.epiis.HotelLocal.staticdata.EstadoHabitacion;
import com.epiis.HotelLocal.staticdata.EstadoPedido;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class PedidoBusiness {

    @Autowired
    private PedidoRepository pedidoRepository;
    @Autowired
    private DetallePedidoRepository detallePedidoRepository;
    @Autowired
    private HabitacionRepository habitacionRepository;
    @Autowired
    private ProductoRepository productoRepository;

    @Transactional
    public PedidoResponse crear(PedidoRequest request) {
        if (request.getHabitacionId() == null) {
            throw new RuntimeException("Habitación no indicada");
        }

        Habitacion habitacion = habitacionRepository.findById(request.getHabitacionId())
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));

        if (!EstadoHabitacion.OCUPADA.equalsIgnoreCase(habitacion.getEstado())) {
            throw new RuntimeException("La habitación no se encuentra ocupada");
        }

        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new RuntimeException("El pedido no tiene productos");
        }

        Pedido pedido = new Pedido();
        pedido.setHabitacion(habitacion);
        pedido.setFecha(LocalDateTime.now());
        pedido.setEstado(EstadoPedido.PENDIENTE);
        pedido.setTotal(BigDecimal.ZERO);
        pedido = pedidoRepository.save(pedido);

        BigDecimal total = BigDecimal.ZERO;
        for (ItemPedidoRequest item : request.getItems()) {
            if (item.getProductoId() == null) {
                throw new RuntimeException("Producto no válido");
            }
            if (item.getCantidad() == null || item.getCantidad() <= 0) {
                throw new RuntimeException("La cantidad debe ser mayor a 0");
            }

            Producto producto = productoRepository.findById(item.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            if (!Boolean.TRUE.equals(producto.getDisponible())) {
                throw new RuntimeException("Producto no disponible: " + producto.getNombre());
            }

            BigDecimal subtotal = producto.getPrecio()
                    .multiply(BigDecimal.valueOf(item.getCantidad()));

            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(producto);
            detalle.setCantidad(item.getCantidad());
            detalle.setSubtotal(subtotal);
            detallePedidoRepository.save(detalle);

            total = total.add(subtotal);
        }

        pedido.setTotal(total);
        pedido = pedidoRepository.save(pedido);

        return convertir(pedido);
    }

    public List<PedidoResponse> listarTodos() {
        List<PedidoResponse> lista = new ArrayList<>();
        for (Pedido pedido : pedidoRepository.findAllByOrderByFechaDesc()) {
            lista.add(convertir(pedido));
        }
        return lista;
    }

    public List<PedidoResponse> listarPorHabitacion(Integer habitacionId) {
        List<PedidoResponse> lista = new ArrayList<>();
        for (Pedido pedido : pedidoRepository.findByHabitacionIdOrderByFechaDesc(habitacionId)) {
            lista.add(convertir(pedido));
        }
        return lista;
    }

    public PedidoResponse cambiarEstado(Integer id, String estado) {
        if (!EstadoPedido.PENDIENTE.equals(estado)
                && !EstadoPedido.EN_PREPARACION.equals(estado)
                && !EstadoPedido.ENTREGADO.equals(estado)) {
            throw new RuntimeException("Estado no válido");
        }

        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
        pedido.setEstado(estado);
        return convertir(pedidoRepository.save(pedido));
    }

    private PedidoResponse convertir(Pedido pedido) {
        PedidoResponse response = new PedidoResponse();
        response.setId(pedido.getId());
        response.setHabitacion(pedido.getHabitacion().getNumero());
        response.setFecha(pedido.getFecha());
        response.setEstado(pedido.getEstado());
        response.setTotal(pedido.getTotal());

        List<DetallePedidoResponse> detalles = new ArrayList<>();
        for (DetallePedido d : detallePedidoRepository.findByPedidoId(pedido.getId())) {
            DetallePedidoResponse dr = new DetallePedidoResponse();
            dr.setProducto(d.getProducto().getNombre());
            dr.setCantidad(d.getCantidad());
            dr.setSubtotal(d.getSubtotal());
            detalles.add(dr);
        }
        response.setDetalles(detalles);

        return response;
    }
}