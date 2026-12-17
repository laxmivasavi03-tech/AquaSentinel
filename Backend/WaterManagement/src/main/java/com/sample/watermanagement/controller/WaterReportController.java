
package com.sample.watermanagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.sample.watermanagement.entity.WaterReport;
import com.sample.watermanagement.dto.WaterReportResponse;
import com.sample.watermanagement.service.WaterReportService;

@RestController
@RequestMapping("/api/reports")
public class WaterReportController {

    @Autowired
    private WaterReportService reportService;

    // Submit a new leakage report
    @PostMapping
    public ResponseEntity<?> submitReport(
            @RequestBody WaterReport report,
            Authentication authentication) {

        try {

            WaterReport savedReport = reportService.submitReport(
                    report,
                    authentication.getName()
            );

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(new WaterReportResponse(savedReport));

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    // Get reports submitted by logged-in user
    @GetMapping("/my")
    public ResponseEntity<List<WaterReportResponse>> getMyReports(
            Authentication authentication) {

        List<WaterReportResponse> reports =
                reportService.getMyReports(authentication.getName())
                .stream()
                .map(WaterReportResponse::new)
                .toList();

        return ResponseEntity.ok(reports);
    }

    // Get a particular report
    @GetMapping("/{id}")
    public ResponseEntity<?> getReportById(@PathVariable Long id) {

        try {

            WaterReport report = reportService.getReportById(id);

            return ResponseEntity.ok(
                    new WaterReportResponse(report)
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }
}
