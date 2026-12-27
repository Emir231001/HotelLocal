package com.epiis.HotelLocal.business;

import com.epiis.HotelLocal.entity.Usuario;
import com.epiis.HotelLocal.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UsuarioBusiness {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario login(String usuario, String clave) {
        if (usuario == null || usuario.isBlank() || clave == null || clave.isBlank()) {
            throw new RuntimeException("Ingresa usuario y contraseña");
        }

        Usuario encontrado = usuarioRepository.findByUsuario(usuario.trim())
                .orElseThrow(() -> new RuntimeException("Usuario o contraseña incorrectos"));

        if (!encontrado.getClave().equals(clave)) {
            throw new RuntimeException("Usuario o contraseña incorrectos");
        }

        return encontrado;
    }

    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    public Usuario crear(Usuario nuevo) {
        if (nuevo.getUsuario() == null || nuevo.getUsuario().isBlank()) {
            throw new RuntimeException("Ingresa un nombre de usuario");
        }
        if (nuevo.getClave() == null || nuevo.getClave().isBlank()) {
            throw new RuntimeException("Ingresa una contraseña");
        }

        String nombreUsuario = nuevo.getUsuario().trim();
        if (usuarioRepository.findByUsuario(nombreUsuario).isPresent()) {
            throw new RuntimeException("Ese usuario ya existe");
        }

        // Si enviaron nombre completo se usa; si no, se respalda con el usuario
        String nombre = (nuevo.getNombre() != null && !nuevo.getNombre().isBlank())
                ? nuevo.getNombre().trim()
                : nombreUsuario;

        String rol = "ADMIN".equalsIgnoreCase(nuevo.getRol()) ? "ADMIN" : "RECEPCION";

        Usuario usuario = new Usuario();
        usuario.setNombre(nombre);
        usuario.setUsuario(nombreUsuario);
        usuario.setClave(nuevo.getClave());
        usuario.setRol(rol);

        return usuarioRepository.save(usuario);
    }

    public void eliminar(Integer id) {
        if (!usuarioRepository.existsById(id)) {
            throw new RuntimeException("Usuario no encontrado");
        }
        usuarioRepository.deleteById(id);
    }
}