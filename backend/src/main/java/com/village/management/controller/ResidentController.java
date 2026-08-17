package com.village.management.controller;

import com.village.management.entity.Resident;
import com.village.management.service.ResidentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/residents")
@CrossOrigin(origins = "*")
public class ResidentController {

    private final ResidentService residentService;

    public ResidentController(ResidentService residentService) {
        this.residentService = residentService;
    }

    @GetMapping
    public ResponseEntity<List<Resident>> getAllResidents() {
        return ResponseEntity.ok(residentService.getAllResidents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resident> getResident(@PathVariable Long id) {
        return ResponseEntity.ok(residentService.getResidentById(id));
    }

    @PostMapping
    public ResponseEntity<Resident> createResident(
            @RequestBody Resident resident) {

        return ResponseEntity.ok(
                residentService.createResident(resident)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resident> updateResident(
            @PathVariable Long id,
            @RequestBody Resident resident) {

        return ResponseEntity.ok(
                residentService.updateResident(id, resident)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteResident(
            @PathVariable Long id) {

        residentService.deleteResident(id);

        return ResponseEntity.ok("Resident deleted successfully");
    }
}