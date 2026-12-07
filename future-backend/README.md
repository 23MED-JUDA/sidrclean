# Future backend scaffold

Backend is intentionally not implemented in this frontend starter.

Recommended stack for traditional/shared hosting:
- PHP 8.2+
- MySQL 8 / MariaDB
- PDO prepared statements
- Session-based admin authentication
- CSRF protection, server-side validation, rate limiting
- HTTPS enforced

Suggested API:
- POST /api/bookings
- GET /api/services
- GET /api/availability
- Admin-only endpoints for booking management, service pricing and service areas

Suggested tables:
- admins
- customers
- services
- service_areas
- bookings
- booking_items
- availability_slots
- booking_status_history

Never put database credentials or secret keys in frontend JavaScript. Do not store real customer booking data in localStorage.
