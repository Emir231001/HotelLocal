package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.dto.request.ReservaRequest;
import com.epiis.HotelLocal.dto.response.ReservaResponse;
import com.epiis.HotelLocal.entity.Espacio;
import com.epiis.HotelLocal.entity.Habitacion;
import com.epiis.HotelLocal.entity.Reserva;
import com.epiis.HotelLocal.repository.EspacioRepository;
import com.epiis.HotelLocal.repository.HabitacionRepository;
import com.epiis.HotelLocal.repository.ReservaRepository;
import com.epiis.HotelLocal.staticdata.EstadoHabitacion;
import com.epiis.HotelLocal.staticdata.EstadoReserva;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ReservaBusiness {

    @Autowired
    private ReservaRepository reservaRepository;
    @Autowired
    private EspacioRepository espacioRepository;
    @Autowired
    private HabitacionRepository habitacionRepository;

    public ReservaResponse crear(ReservaRequest request) {
        if (request.getEspacioId() == null || request.getHabitacionId() == null
                || request.getFecha() == null || request.getHoraInicio() == null
                || request.getHoraFin() == null) {
            throw new RuntimeException("Completa todos los campos de la reserva");
        }

        Espacio espacio = espacioRepository.findById(request.getEspacioId())
                .orElseThrow(() -> new RuntimeException("Espacio no encontrado"));
        Habitacion habitacion = habitacionRepository.findById(request.getHabitacionId())
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));

        if (!EstadoHabitacion.OCUPADA.equalsIgnoreCase(habitacion.getEstado())) {
            throw new RuntimeException("La habitación no se encuentra ocupada");
        }

        LocalDate hoy = LocalDate.now();
        if (request.getFecha().isBefore(hoy)) {
            throw new RuntimeException("No se pueden hacer reservas en fechas pasadas");
        }
        if (request.getFecha().equals(hoy) && request.getHoraInicio().isBefore(LocalTime.now())) {
            throw new RuntimeException("La hora de inicio ya pasó");
        }
        if (!request.getHoraInicio().isBefore(request.getHoraFin())) {
            throw new RuntimeException("La hora de inicio debe ser menor a la hora de fin");
        }

        long cruces = reservaRepository.contarCruces(
                request.getEspacioId(),
                request.getFecha(),
                request.getHoraInicio(),
                request.getHoraFin());
        if (cruces > 0) {
            throw new RuntimeException("El espacio ya está reservado en ese horario");
        }

        Reserva reserva = new Reserva();
        reserva.setEspacio(espacio);
        reserva.setHabitacion(habitacion);
        reserva.setFecha(request.getFecha());
        reserva.setHoraInicio(request.getHoraInicio());
        reserva.setHoraFin(request.getHoraFin());
        reserva.setEstado(EstadoReserva.PENDIENTE);

        return convertir(reservaRepository.save(reserva));
    }

    public List<ReservaResponse> listarPorFecha(LocalDate fecha) {
        List<ReservaResponse> lista = new ArrayList<>();
        for (Reserva reserva : reservaRepository.findByFechaOrderByHoraInicio(fecha)) {
            lista.add(convertir(reserva));
        }
        return lista;
    }

    public List<ReservaResponse> listarTodas() {
        List<ReservaResponse> lista = new ArrayList<>();
        for (Reserva reserva : reservaRepository.findAllByOrderByFechaAscHoraInicioAsc()) {
            lista.add(convertir(reserva));
        }
        return lista;
    }

    public List<ReservaResponse> listarPorHabitacion(Integer habitacionId) {
        List<ReservaResponse> lista = new ArrayList<>();
        for (Reserva reserva : reservaRepository.findByHabitacionIdOrderByFechaDescHoraInicioDesc(habitacionId)) {
            lista.add(convertir(reserva));
        }
        return lista;
    }

    public ReservaResponse confirmar(Integer id) {
        Reserva reserva = reservaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada"));
        reserva.setEstado(EstadoReserva.CONFIRMADA);
        return convertir(reservaRepository.save(reserva));
    }

    private ReservaResponse convertir(Reserva reserva) {
        ReservaResponse response = new ReservaResponse();
        response.setId(reserva.getId());
        response.setEspacio(reserva.getEspacio().getNombre());
        response.setHabitacion(reserva.getHabitacion().getNumero());
        response.setFecha(reserva.getFecha());
        response.setHoraInicio(reserva.getHoraInicio());
        response.setHoraFin(reserva.getHoraFin());
        response.setEstado(reserva.getEstado());
        return response;
    }
}