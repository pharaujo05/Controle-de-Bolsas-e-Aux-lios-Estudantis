# Sistema de Controle de Bolsas e Auxílios Estudantis

## Overview

This is a Django-based web application for managing student scholarships and financial aid ("bolsas e auxílios"). The system allows administrators to track students, types of financial assistance, and the grants/concessions linking students to their benefits.

The application provides user authentication, a dashboard for viewing active grants, and a REST API for data operations. It's designed as a simple, server-rendered application with minimal JavaScript for dynamic data loading.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Framework
- **Django 5.x** serves as the core web framework
- **django-ninja** provides a fast, Pydantic-based REST API layer
- The project follows Django's conventional structure with a `config` package for settings and a `core` app for business logic

### Application Structure
```
config/          - Django project configuration (settings, urls, wsgi/asgi)
core/            - Main application with models, views, API, and URLs
templates/       - Django HTML templates
static/          - CSS and JavaScript files
```

### Data Models
Three core models in `core/models.py`:
1. **Aluno** (Student) - stores student information including name, registration number, CPF, course, and family income
2. **TipoAuxilio** (Aid Type) - defines types of financial assistance with default values
3. **Concessao** (Grant) - links students to aid types with date ranges and active status

### Authentication
- Uses Django's built-in `django.contrib.auth` system
- Session-based authentication with standard login/logout/registration views
- Dashboard view is protected with `@login_required` decorator
- Login redirects configured in settings

### API Design
- REST API built with django-ninja at `/api/` prefix
- Pydantic schemas for request/response validation
- Endpoints:
  - `GET /api/alunos` - List all students
  - `POST /api/alunos` - Create a new student
  - `GET /api/concessoes` - List all grants with related student and aid type data

### Frontend Architecture
- Server-side rendering using Django Templates
- Base template (`base.html`) with header navigation and content blocks
- Vanilla CSS with CSS custom properties for theming
- Vanilla JavaScript using Fetch API to load data from the API into the dashboard table

### URL Routing
- Admin panel at `/admin/`
- API routes at `/api/`
- Core app routes (login, logout, cadastro, dashboard) at root level

## External Dependencies

### Python Packages (requirements.txt)
- **Django>=5.0** - Web framework
- **django-ninja>=1.0** - API framework with automatic OpenAPI documentation

### Database
- **SQLite3** - Default Django database, stored as `db.sqlite3` in project root
- Migrations are managed through Django's migration system

### Static Files
- Served from `/static/` directory
- No build process required - plain CSS and JavaScript files

### No External Services
- The application is self-contained with no external API integrations
- No third-party authentication providers
- No external databases or caching services

### Development Commands
```bash
python manage.py migrate          # Apply database migrations
python manage.py createsuperuser  # Create admin user
python manage.py runserver 0.0.0.0:5000  # Run development server
```