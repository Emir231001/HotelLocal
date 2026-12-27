package com.epiis.HotelLocal.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "configuracion")
@Getter
@Setter
public class Configuracion {

    // Siempre vale 1: el hotel tiene una sola configuración
    @Id
    private Integer id;

    private String nombre;
    private String telefono;

    @Column(columnDefinition = "TEXT")
    private String informacion;
}