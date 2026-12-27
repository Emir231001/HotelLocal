package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Estancia;
import com.epiis.HotelLocal.entity.Habitacion;
import com.epiis.HotelLocal.repository.EstanciaRepository;
import com.epiis.HotelLocal.repository.HabitacionRepository;
import com.epiis.HotelLocal.repository.PedidoRepository;
import com.epiis.HotelLocal.repository.SolicitudRepository;
import com.epiis.HotelLocal.staticdata.EstadoHabitacion;
import com.epiis.HotelLocal.staticdata.EstadoPedido;
import com.epiis.HotelLocal.staticdata.EstadoSolicitud;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class HabitacionBusiness {

    @Autowired
    private HabitacionRepository habitacionRepository;
    @Autowired
    private PedidoRepository pedidoRepository;
    @Autowired
    private SolicitudRepository solicitudRepository;
    @Autowired
    private EstanciaRepository estanciaRepository;

    public List<Habitacion> listar() {
        return habitacionRepository.findAll();
    }

    public Habitacion buscarPorQr(String codigoQr) {
        return habitacionRepository.findByCodigoQr(codigoQr)
                .orElseThrow(() -> new RuntimeException("Código QR no válido"));
    }

    public Habitacion crear(Habitacion habitacion) {
        if (habitacion.getNumero() == null || habitacion.getNumero().isBlank()) {
            throw new RuntimeException("Escribe el número de habitación");
        }
        String numero = habitacion.getNumero().trim();
        if (habitacionRepository.findByNumero(numero).isPresent()) {
            throw new RuntimeException("Ya existe la habitación " + numero);
        }

        String sufijo = UUID.randomUUID().toString().substring(0, 4).toUpperCase();
        habitacion.setNumero(numero);
        habitacion.setCodigoQr("QR-" + numero + "-" + sufijo);
        habitacion.setEstado(EstadoHabitacion.DISPONIBLE);

        return habitacionRepository.save(habitacion);
    }

    // Cambia estado y registra/finaliza la estancia con nombre y DNI
    public Habitacion cambiarEstado(Integer id, String estado, LocalDate fechaIngreso, LocalDate fechaSalida,
                                    String nombreHuesped, String dni) {
        if (!EstadoHabitacion.DISPONIBLE.equals(estado)
                && !EstadoHabitacion.OCUPADA.equals(estado)
                && !EstadoHabitacion.MANTENIMIENTO.equals(estado)) {
            throw new RuntimeException("Estado de habitación no válido");
        }

        Habitacion habitacion = habitacionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));

        if (EstadoHabitacion.DISPONIBLE.equals(estado)) {
            long pedidosPendientes = pedidoRepository.countByHabitacionIdAndEstadoNot(id, EstadoPedido.ENTREGADO);
            long solicitudesPendientes = solicitudRepository.countByHabitacionIdAndEstado(id, EstadoSolicitud.PENDIENTE);

            if (pedidosPendientes > 0 || solicitudesPendientes > 0) {
                throw new RuntimeException("Atiende los pedidos y solicitudes pendientes antes de liberar la habitación");
            }
            // Cierra la estancia activa si existe
            estanciaRepository.findFirstByHabitacionIdAndEstadoOrderByIdDesc(id, "ACTIVA")
                    .ifPresent(estancia -> {
                        estancia.setEstado("FINALIZADA");
                        estanciaRepository.save(estancia);
                    });

            habitacion.setFechaIngreso(null);
            habitacion.setFechaSalida(null);
        } else if (EstadoHabitacion.OCUPADA.equals(estado)) {
            LocalDate ingreso = (fechaIngreso != null)
                    ? fechaIngreso
                    : (habitacion.getFechaIngreso() != null ? habitacion.getFechaIngreso() : LocalDate.now());
            LocalDate salida = (fechaSalida != null)
                    ? fechaSalida
                    : (habitacion.getFechaSalida() != null ? habitacion.getFechaSalida() : ingreso.plusDays(1));

            if (salida.isBefore(ingreso)) {
                throw new RuntimeException("La fecha de salida no puede ser anterior a la de ingreso");
            }

            // Busca si ya tiene estancia activa; si no, crea una nueva exigiendo Nombre y DNI
            Estancia estancia = estanciaRepository.findFirstByHabitacionIdAndEstadoOrderByIdDesc(id, "ACTIVA")
                    .orElse(null);

            if (estancia == null) {
                if (nombreHuesped == null || nombreHuesped.isBlank() || dni == null || dni.isBlank()) {
                    throw new RuntimeException("Ingresa el nombre y DNI del huésped para ocupar la habitación");
                }
                estancia = new Estancia();
                estancia.setHabitacion(habitacion);
                estancia.setNombreHuesped(nombreHuesped.trim());
                estancia.setDni(dni.trim());
                estancia.setEstado("ACTIVA");
            } else {
                if (nombreHuesped != null && !nombreHuesped.isBlank()) {
                    estancia.setNombreHuesped(nombreHuesped.trim());
                }
                if (dni != null && !dni.isBlank()) {
                    estancia.setDni(dni.trim());
                }
            }
            estancia.setFechaIngreso(ingreso);
            estancia.setFechaSalida(salida);
            estanciaRepository.save(estancia);

            habitacion.setFechaIngreso(ingreso);
            habitacion.setFechaSalida(salida);
        } else {
            // En mantenimiento se cierra cualquier estancia activa
            estanciaRepository.findFirstByHabitacionIdAndEstadoOrderByIdDesc(id, "ACTIVA")
                    .ifPresent(estancia -> {
                        estancia.setEstado("FINALIZADA");
                        estanciaRepository.save(estancia);
                    });
            habitacion.setFechaIngreso(null);
            habitacion.setFechaSalida(null);
        }

        habitacion.setEstado(estado);
        return habitacionRepository.save(habitacion);
    }
}