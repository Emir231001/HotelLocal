package com.epiis.HotelLocal.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SolicitudRequest {
    private Integer servicioId;
    private Integer habitacionId;
    private String nota;
    private String foto;
}