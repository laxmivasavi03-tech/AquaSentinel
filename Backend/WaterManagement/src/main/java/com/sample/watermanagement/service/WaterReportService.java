
package com.sample.watermanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sample.watermanagement.entity.User;
import com.sample.watermanagement.entity.WaterReport;
import com.sample.watermanagement.repository.userRepository;
import com.sample.watermanagement.repository.WaterReportRepository;

@Service
public class WaterReportService {

    @Autowired
    private WaterReportRepository reportRepository;

    @Autowired
    private userRepository userRepository;

    // Submit a new water leakage report
    public WaterReport submitReport(WaterReport report, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        report.setReporter(user);

        report.setStatus("SUBMITTED");

        if (report.getSeverity() == null ||
                report.getSeverity().isBlank()) {
            report.setSeverity("MEDIUM");
        }

        return reportRepository.save(report);
    }

    // Get all leakage reports
    public List<WaterReport> getAllReports() {
        return reportRepository.findAll();
    }

    // Get reports submitted by logged-in user
    public List<WaterReport> getMyReports(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        return reportRepository.findByReporter_UserId(
                user.getUserId()
        );
    }

    // Get a particular report
    public WaterReport getReportById(Long id) {

        return reportRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Report not found"));
    }
}
