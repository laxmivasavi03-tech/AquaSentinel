
package com.sample.watermanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sample.watermanagement.entity.WaterReport;

public interface WaterReportRepository
        extends JpaRepository<WaterReport, Long> {

    List<WaterReport> findByReporter_UserId(Long userId);

    List<WaterReport> findByStatus(String status);

}
