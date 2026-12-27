package com.epiis.HotelLocal.dto.response;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
public class SolicitudResponse {
    private Integer id;
    private String servicio;
    private String habitacion;
    private String nota;
    private LocalDateTime fecha;
    private String estado;
    private String foto;
}