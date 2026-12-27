package com.epiis.HotelLocal.business;
import com.epiis.HotelLocal.staticdata.EstadoHabitacion;
import com.epiis.HotelLocal.dto.request.SolicitudRequest;
import com.epiis.HotelLocal.dto.response.SolicitudResponse;
import com.epiis.HotelLocal.entity.Habitacion;
import com.epiis.HotelLocal.entity.Servicio;
import com.epiis.HotelLocal.entity.Solicitud;
import com.epiis.HotelLocal.repository.HabitacionRepository;
import com.epiis.HotelLocal.repository.ServicioRepository;
import com.epiis.HotelLocal.repository.SolicitudRepository;
import com.epiis.HotelLocal.staticdata.EstadoSolicitud;
import com.epiis.HotelLocal.staticdata.TipoServicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class SolicitudBusiness {

    @Autowired
    private SolicitudRepository solicitudRepository;
    @Autowired
    private ServicioRepository servicioRepository;
    @Autowired
    private HabitacionRepository habitacionRepository;

    // El huésped envía una solicitud (limpieza, toallas, etc.)
    public SolicitudResponse crear(SolicitudRequest request) {
        Servicio servicio = servicioRepository.findById(request.getServicioId())
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado"));
        Habitacion habitacion = habitacionRepository.findById(request.getHabitacionId())
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));
        
     // Solo una habitación ocupada puede enviar solicitudes
        if (!EstadoHabitacion.OCUPADA.equalsIgnoreCase(habitacion.getEstado())) {
            throw new RuntimeException("La habitación no se encuentra ocupada");
        }

        // Solo los servicios de tipo SOLICITUD y activos reciben solicitudes
        if (!TipoServicio.SOLICITUD.equals(servicio.getTipo())) {
            throw new RuntimeException("Este servicio no recibe solicitudes");
        }
        if (!Boolean.TRUE.equals(servicio.getActivo())) {
            throw new RuntimeException("Este servicio no está disponible");
        }

        Solicitud solicitud = new Solicitud();
        solicitud.setServicio(servicio);
        solicitud.setHabitacion(habitacion);
        solicitud.setNota(request.getNota());
        solicitud.setFoto(request.getFoto());
        solicitud.setFecha(LocalDateTime.now());
        solicitud.setEstado(EstadoSolicitud.PENDIENTE);

        return convertir(solicitudRepository.save(solicitud));
    }

    // Panel admin: todas, las más recientes primero
    public List<SolicitudResponse> listarTodas() {
        List<SolicitudResponse> lista = new ArrayList<>();
        for (Solicitud solicitud : solicitudRepository.findAllByOrderByFechaDesc()) {
            lista.add(convertir(solicitud));
        }
        return lista;
    }

    // Pantalla "Mis solicitudes" del huésped
    public List<SolicitudResponse> listarPorHabitacion(Integer habitacionId) {
        List<SolicitudResponse> lista = new ArrayList<>();
        for (Solicitud solicitud : solicitudRepository.findByHabitacionId(habitacionId)) {
            lista.add(convertir(solicitud));
        }
        return lista;
    }

    // El personal marca la solicitud como atendida
    public SolicitudResponse atender(Integer id) {
        Solicitud solicitud = solicitudRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Solicitud no encontrada"));
        solicitud.setEstado(EstadoSolicitud.ATENDIDA);
        return convertir(solicitudRepository.save(solicitud));
    }

    private SolicitudResponse convertir(Solicitud solicitud) {
        SolicitudResponse response = new SolicitudResponse();
        response.setId(solicitud.getId());
        response.setServicio(solicitud.getServicio().getNombre());
        response.setHabitacion(solicitud.getHabitacion().getNumero());
        response.setNota(solicitud.getNota());
        response.setFecha(solicitud.getFecha());
        response.setEstado(solicitud.getEstado());
        response.setFoto(solicitud.getFoto());
        return response;
    }
}