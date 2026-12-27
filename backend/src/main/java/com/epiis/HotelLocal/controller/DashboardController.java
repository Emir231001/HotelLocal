package com.epiis.HotelLocal.controller;

import com.epiis.HotelLocal.business.DashboardBusiness;
import com.epiis.HotelLocal.dto.response.DashboardResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardBusiness dashboardBusiness;

    // Las 4 tarjetas del panel administrativo
    @GetMapping
    public DashboardResponse obtenerResumen() {
        return dashboardBusiness.obtenerResumen();
    }
}