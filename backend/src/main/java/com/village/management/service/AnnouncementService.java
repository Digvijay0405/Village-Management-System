package com.village.management.service;

import com.village.management.entity.Announcement;
import com.village.management.repository.AnnouncementRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public AnnouncementService(AnnouncementRepository announcementRepository) {
        this.announcementRepository = announcementRepository;
    }

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAll();
    }

    public Announcement getAnnouncementById(Long id) {
        return announcementRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Announcement not found with id: " + id
                        ));
    }

    public Announcement createAnnouncement(Announcement announcement) {
        return announcementRepository.save(announcement);
    }

    public Announcement updateAnnouncement(
            Long id,
            Announcement announcementDetails) {

        Announcement announcement = getAnnouncementById(id);

        announcement.setTitle(announcementDetails.getTitle());
        announcement.setMessage(announcementDetails.getMessage());
        announcement.setCategory(announcementDetails.getCategory());
        announcement.setPriority(announcementDetails.getPriority());
        announcement.setStatus(announcementDetails.getStatus());

        return announcementRepository.save(announcement);
    }

    public void deleteAnnouncement(Long id) {

        if (!announcementRepository.existsById(id)) {
            throw new RuntimeException(
                    "Announcement not found with id: " + id
            );
        }

        announcementRepository.deleteById(id);
    }
}