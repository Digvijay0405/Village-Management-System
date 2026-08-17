package com.village.management.service;

import com.village.management.entity.Scheme;
import com.village.management.repository.SchemeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SchemeService {

    private final SchemeRepository schemeRepository;

    public SchemeService(SchemeRepository schemeRepository) {
        this.schemeRepository = schemeRepository;
    }

    public List<Scheme> getAllSchemes() {
        return schemeRepository.findAll();
    }

    public Scheme getSchemeById(Long id) {
        return schemeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Scheme not found with id: " + id));
    }

    public Scheme createScheme(Scheme scheme) {
        return schemeRepository.save(scheme);
    }

    public Scheme updateScheme(Long id, Scheme schemeDetails) {

        Scheme scheme = getSchemeById(id);

        scheme.setName(schemeDetails.getName());
        scheme.setDescription(schemeDetails.getDescription());
        scheme.setCategory(schemeDetails.getCategory());
        scheme.setEligibility(schemeDetails.getEligibility());
        scheme.setStatus(schemeDetails.getStatus());

        return schemeRepository.save(scheme);
    }

    public void deleteScheme(Long id) {

        if (!schemeRepository.existsById(id)) {
            throw new RuntimeException("Scheme not found with id: " + id);
        }

        schemeRepository.deleteById(id);
    }
}