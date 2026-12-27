package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Espacio;
import com.epiis.HotelLocal.repository.EspacioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EspacioBusiness {

    @Autowired
    private EspacioRepository espacioRepository;

    public List<Espacio> listar() {
        return espacioRepository.findAll();
    }

    public Espacio guardar(Espacio espacio) {
        if (espacio.getNombre() == null || espacio.getNombre().isBlank()) {
            throw new RuntimeException("El espacio necesita un nombre");
        }
        if (espacio.getCapacidad() == null || espacio.getCapacidad() <= 0) {
            throw new RuntimeException("La capacidad debe ser mayor a 0");
        }
        return espacioRepository.save(espacio);
    }

    public void eliminar(Integer id) {
        espacioRepository.deleteById(id);
    }
}