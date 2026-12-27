package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Configuracion;
import com.epiis.HotelLocal.repository.ConfiguracionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ConfiguracionBusiness {

    // La configuración siempre se guarda en la fila 1
    private static final Integer ID = 1;

    @Autowired
    private ConfiguracionRepository configuracionRepository;

    public Configuracion obtener() {
        return configuracionRepository.findById(ID)
                .orElseThrow(() -> new RuntimeException("Falta la configuración del hotel"));
    }

    public Configuracion guardar(Configuracion configuracion) {
        if (configuracion.getNombre() == null || configuracion.getNombre().isBlank()) {
            throw new RuntimeException("El hotel necesita un nombre");
        }

        // Aunque llegue otro id, siempre se actualiza la misma fila
        configuracion.setId(ID);
        return configuracionRepository.save(configuracion);
    }
}