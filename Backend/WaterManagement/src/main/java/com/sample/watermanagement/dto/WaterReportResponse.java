
package com.sample.watermanagement.dto;

import java.time.LocalDateTime;

import com.sample.watermanagement.entity.WaterReport;

public class WaterReportResponse {

    private Long reportId;
    private String category;
    private String description;
    private String address;
    private Double latitude;
    private Double longitude;
    private String severity;
    private String status;
    private LocalDateTime reportedAt;
    private String reporterName;

    public WaterReportResponse(WaterReport report) {

        this.reportId = report.getReportId();
        this.category = report.getCategory();
        this.description = report.getDescription();
        this.address = report.getAddress();
        this.latitude = report.getLatitude();
        this.longitude = report.getLongitude();
        this.severity = report.getSeverity();
        this.status = report.getStatus();
        this.reportedAt = report.getReportedAt();
        this.reporterName = report.getReporter().getFullName();
    }

    public Long getReportId() {
        return reportId;
    }

    public String getCategory() {
        return category;
    }

    public String getDescription() {
        return description;
    }

    public String getAddress() {
        return address;
    }

    public Double getLatitude() {
        return latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public String getSeverity() {
        return severity;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getReportedAt() {
        return reportedAt;
    }

    public String getReporterName() {
        return reporterName;
    }
}
