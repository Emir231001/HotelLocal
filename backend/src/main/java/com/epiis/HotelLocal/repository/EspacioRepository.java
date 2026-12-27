package com.epiis.HotelLocal.repository;

import com.epiis.HotelLocal.entity.Espacio;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EspacioRepository extends JpaRepository<Espacio, Integer> {
    // Con los métodos de JpaRepository (findAll, save, deleteById) alcanza
}