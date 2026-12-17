
package com.sample.watermanagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.sample.watermanagement.dto.WaterReportResponse;
import com.sample.watermanagement.service.WaterReportService;

@RestController
@RequestMapping("/api/coordinator")
public class CoordinatorController {

    @Autowired
    private WaterReportService reportService;

    // View all leakage reports
    @GetMapping("/reports")
    @PreAuthorize("hasRole('COORDINATOR')")
    public ResponseEntity<List<WaterReportResponse>> getAllReports() {

        List<WaterReportResponse> reports =
                reportService.getAllReports()
                .stream()
                .map(WaterReportResponse::new)
                .toList();

        return ResponseEntity.ok(reports);
    }
}
