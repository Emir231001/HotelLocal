package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.UsuarioBusiness;
import com.epiis.HotelLocal.entity.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioBusiness usuarioBusiness;

    @PostMapping("/login")
    public Usuario login(@RequestBody Usuario request) {
        return usuarioBusiness.login(request.getUsuario(), request.getClave());
    }

    @GetMapping
    public List<Usuario> listar() {
        return usuarioBusiness.listar();
    }

    @PostMapping
    public Usuario crear(@RequestBody Usuario usuario) {
        return usuarioBusiness.crear(usuario);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        usuarioBusiness.eliminar(id);
    }
}