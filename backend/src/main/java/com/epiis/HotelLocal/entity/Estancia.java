package com.epiis.HotelLocal.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Entity
@Table(name = "estancia")
@Getter
@Setter
public class Estancia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "habitacion_id", nullable = false)
    private Habitacion habitacion;

    @Column(name = "nombre_huesped", nullable = false)
    private String nombreHuesped;

    @Column(name = "dni", nullable = false, length = 15)
    private String dni;

    @Column(name = "fecha_ingreso")
    private LocalDate fechaIngreso;

    @Column(name = "fecha_salida")
    private LocalDate fechaSalida;

    // "ACTIVA" o "FINALIZADA"
    private String estado;
}