package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Configuracion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConfiguracionRepository extends JpaRepository<Configuracion, Integer> {
    // Con los métodos de JpaRepository (findById, save) alcanza
}