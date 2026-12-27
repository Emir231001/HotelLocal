package com.epiis.HotelLocal.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ItemPedidoRequest {
    private Integer productoId;
    private Integer cantidad;
}