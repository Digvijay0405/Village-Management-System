CREATE DATABASE village_management;

USE village_management;

-- =========================================
-- USERS
-- =========================================

CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'OFFICER', 'RESIDENT') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =========================================
-- RESIDENTS
-- =========================================

CREATE TABLE residents (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    gender VARCHAR(20),
    date_of_birth DATE,
    phone VARCHAR(15),
    email VARCHAR(150),
    address VARCHAR(255),
    occupation VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
);


-- =========================================
-- COMPLAINTS
-- =========================================

CREATE TABLE complaints (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    resident_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('PENDING', 'IN_PROGRESS', 'RESOLVED', 'REJECTED')
        DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,

    FOREIGN KEY (resident_id)
        REFERENCES residents(id)
        ON DELETE CASCADE
);


-- =========================================
-- SCHEMES
-- =========================================

CREATE TABLE schemes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    eligibility TEXT,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE', 'INACTIVE')
        DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =========================================
-- SCHEME APPLICATIONS
-- =========================================

CREATE TABLE scheme_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    resident_id BIGINT NOT NULL,
    scheme_id BIGINT NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED')
        DEFAULT 'PENDING',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (resident_id)
        REFERENCES residents(id)
        ON DELETE CASCADE,

    FOREIGN KEY (scheme_id)
        REFERENCES schemes(id)
        ON DELETE CASCADE
);


-- =========================================
-- ANNOUNCEMENTS
-- =========================================

CREATE TABLE announcements (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    published_by BIGINT,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (published_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);


-- =========================================
-- PAYMENTS
-- =========================================

CREATE TABLE payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    resident_id BIGINT NOT NULL,
    payment_type VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_status ENUM('PENDING', 'PAID', 'FAILED')
        DEFAULT 'PENDING',
    payment_date TIMESTAMP NULL,

    FOREIGN KEY (resident_id)
        REFERENCES residents(id)
        ON DELETE CASCADE
);