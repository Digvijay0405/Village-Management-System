# 🏡 Village Management System

## 📌 Overview

The **Village Management System** is a full-stack web application developed to digitally manage and simplify various administrative activities of a village. The system provides a centralized platform for administrators to manage residents, complaints, government schemes, announcements, and other important village information.

The application provides a professional dashboard where administrators can monitor village statistics and perform CRUD operations through a user-friendly interface.

---

## 🎯 Objectives

The main objective of this project is to replace traditional manual village record management with a centralized digital management system.

The system aims to:

- Digitize village administration
- Maintain resident records efficiently
- Manage and track village complaints
- Provide information about government schemes
- Publish important village announcements
- Reduce manual paperwork
- Improve accessibility of village information
- Provide a centralized administrative dashboard
- Store data securely in a MySQL database

---

## ✨ Features

### 📊 Dashboard

The dashboard provides an overview of the entire village management system.

It displays:

- Total Residents
- Total Complaints
- Active Government Schemes
- Village Status
- Recent Residents
- Quick Actions

---

### 👥 Resident Management

The Resident Management module allows the administrator to maintain complete information about village residents.

Features:

- Add new residents
- View all residents
- Search residents
- Delete residents
- Store resident personal information

Resident details include:

- Full Name
- Gender
- Date of Birth
- Phone Number
- Email
- Address
- Occupation

---

### ⚠️ Complaint Management

The Complaint Management module allows administrators to record and manage complaints submitted by residents.

Features:

- Add complaints
- View complaints
- Store complaint title
- Store complaint description
- Complaint category
- Complaint priority
- Complaint status
- Resident information
- Delete complaints

This helps administrators keep track of issues reported within the village.

---

### 📋 Government Schemes

The Government Schemes module provides information about government schemes available to village residents.

Features:

- Add government schemes
- View available schemes
- Scheme category
- Scheme status
- Benefit amount
- Start date
- End date
- Delete schemes

This allows administrators to maintain centralized information about government welfare schemes.

---

### 📢 Announcements

The Announcement module allows administrators to publish important village announcements and notices.

Examples include:

- Village meetings
- Government announcements
- Public notices
- Events
- Important village updates

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- Font Awesome

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- REST APIs

### Database

- MySQL

### Development Tools

- Visual Studio Code
- IntelliJ IDEA / Eclipse
- MySQL Workbench
- Thunder Client / Postman
- Git
- GitHub

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
                 ┌─────────────────────┐
                 │      Frontend       │
                 │   HTML / CSS / JS   │
                 └──────────┬──────────┘
                            │
                            │ REST API
                            ▼
                 ┌─────────────────────┐
                 │       Backend       │
                 │    Spring Boot      │
                 │                     │
                 │ Controllers         │
                 │ Services            │
                 │ Repositories        │
                 │ Entities            │
                 └──────────┬──────────┘
                            │
                            │ JPA / Hibernate
                            ▼
                 ┌─────────────────────┐
                 │       MySQL         │
                 │      Database       │
                 └─────────────────────┘
