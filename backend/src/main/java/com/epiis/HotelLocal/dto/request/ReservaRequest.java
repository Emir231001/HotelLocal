package com.epiis.HotelLocal.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
public class ReservaRequest {
    private Integer espacioId;
    private Integer habitacionId;
    private LocalDate fecha;
    private LocalTime horaInicio;
    private LocalTime horaFin;
}