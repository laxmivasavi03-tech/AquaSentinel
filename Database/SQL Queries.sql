CREATE DATABASE smartwaterdb;
USE smartwaterdb;
SHOW TABLES;
SELECT * FROM users;
DESCRIBE users;
USE smartwaterdb;
SHOW TABLES;
DESCRIBE water_reports;
USE smartwaterdb;
SELECT * FROM water_reports;
UPDATE users
SET role = 'COORDINATOR'
WHERE email = 'coordinator@gmail.com';
SELECT * FROM users
WHERE email = 'coordinator@gmail.com';
USE smartwaterdb;

SELECT user_id, email, role
FROM users
WHERE email = 'coordinator@gmail.com';
USE smartwaterdb;

UPDATE users
SET role = 'TECHNICIAN'
WHERE email = 'technician@gmail.com';

SELECT user_id, full_name, email, role
FROM users
WHERE email = 'technician@gmail.com';