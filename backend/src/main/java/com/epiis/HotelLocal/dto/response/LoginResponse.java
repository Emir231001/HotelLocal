package com.epiis.HotelLocal.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginResponse {
    private Integer id;
    private String nombre;
    private String rol;
}