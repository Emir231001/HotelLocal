package com.epiis.HotelLocal.dto.response;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
public class DashboardResponse {
    private long pedidosActivos;
    private long reservasHoy;
    private long habitacionesDisponibles;
    private BigDecimal ingresosHoy;
}