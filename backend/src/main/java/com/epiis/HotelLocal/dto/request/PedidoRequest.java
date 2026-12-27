package com.epiis.HotelLocal.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class PedidoRequest {
    private Integer habitacionId;
    private List<ItemPedidoRequest> items;
}