package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Servicio;
import com.epiis.HotelLocal.repository.ServicioRepository;
import com.epiis.HotelLocal.staticdata.TipoServicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ServicioBusiness {

    @Autowired
    private ServicioRepository servicioRepository;

    // Tarjetas del inicio del huésped
    public List<Servicio> listarActivos() {
        return servicioRepository.findByActivoTrueOrderById();
    }

    // Lista completa para el admin
    public List<Servicio> listarTodos() {
        return servicioRepository.findAllByOrderById();
    }

    // Crea un servicio nuevo o actualiza uno existente (si trae id)
    public Servicio guardar(Servicio servicio) {
        if (servicio.getNombre() == null || servicio.getNombre().isBlank()) {
            throw new RuntimeException("El servicio necesita un nombre");
        }

        String tipo = servicio.getTipo();
        if (!TipoServicio.PEDIDO.equals(tipo)
                && !TipoServicio.RESERVA.equals(tipo)
                && !TipoServicio.SOLICITUD.equals(tipo)) {
            throw new RuntimeException("Tipo de servicio no válido");
        }

        // Si no se indicó, el servicio nace activo
        if (servicio.getActivo() == null) {
            servicio.setActivo(true);
        }

        return servicioRepository.save(servicio);
    }

    public void eliminar(Integer id) {
        servicioRepository.deleteById(id);
    }
}