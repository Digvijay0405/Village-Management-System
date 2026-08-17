package com.village.management.service;

import com.village.management.entity.Resident;
import com.village.management.repository.ResidentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResidentService {

    private final ResidentRepository repository;

    public ResidentService(ResidentRepository repository) {
        this.repository = repository;
    }

    public List<Resident> getAllResidents() {
        return repository.findAll();
    }

    public Resident getResidentById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Resident createResident(Resident resident) {
        return repository.save(resident);
    }

    public Resident updateResident(Long id, Resident resident) {

        Resident existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setFullName(resident.getFullName());
        existing.setAge(resident.getAge());
        existing.setGender(resident.getGender());
        existing.setPhone(resident.getPhone());
        existing.setEmail(resident.getEmail());
        existing.setAddress(resident.getAddress());
        existing.setOccupation(resident.getOccupation());

        return repository.save(existing);
    }

    public void deleteResident(Long id) {
        repository.deleteById(id);
    }
}