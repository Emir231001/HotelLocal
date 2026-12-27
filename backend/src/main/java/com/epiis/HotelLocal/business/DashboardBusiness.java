package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.dto.response.DashboardResponse;
import com.epiis.HotelLocal.repository.HabitacionRepository;
import com.epiis.HotelLocal.repository.PedidoRepository;
import com.epiis.HotelLocal.repository.ReservaRepository;
import com.epiis.HotelLocal.staticdata.EstadoHabitacion;
import com.epiis.HotelLocal.staticdata.EstadoPedido;
import com.epiis.HotelLocal.staticdata.EstadoReserva;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class DashboardBusiness {

    @Autowired
    private PedidoRepository pedidoRepository;
    @Autowired
    private ReservaRepository reservaRepository;
    @Autowired
    private HabitacionRepository habitacionRepository;

    public DashboardResponse obtenerResumen() {
        DashboardResponse response = new DashboardResponse();

        LocalDate hoy = LocalDate.now();
        LocalDateTime inicioDia = hoy.atStartOfDay();
        LocalDateTime finDia = hoy.plusDays(1).atStartOfDay();

        response.setPedidosActivos(pedidoRepository.countByEstadoNot(EstadoPedido.ENTREGADO));
        response.setReservasHoy(reservaRepository.countByFechaAndEstadoNot(hoy, EstadoReserva.CANCELADA));
        response.setHabitacionesDisponibles(habitacionRepository.countByEstado(EstadoHabitacion.DISPONIBLE));

        BigDecimal ingresos = pedidoRepository.sumarIngresosEntre(inicioDia, finDia);
        response.setIngresosHoy(ingresos != null ? ingresos : BigDecimal.ZERO);

        return response;
    }
}