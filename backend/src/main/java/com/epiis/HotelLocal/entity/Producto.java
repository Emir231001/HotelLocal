package com.epiis.HotelLocal.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Entity
@Table(name = "producto")
@Getter
@Setter
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nombre;
    private BigDecimal precio;
    private Boolean disponible;
    private String foto;

    // A qué servicio pertenece (Restaurante, Desayunos...)
    @ManyToOne
    @JoinColumn(name = "servicio_id")
    private Servicio servicio;
}