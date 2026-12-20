# Ian Herrera Bermudez — Portafolio Técnico

[![CI - Validación del Portafolio](https://github.com/ianherreraber-eng/ianherreraber-eng.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/ianherreraber-eng/ianherreraber-eng.github.io/actions/workflows/ci.yml)

Portafolio profesional orientado a **Cloud DevOps, Administración de Sistemas y Ciberseguridad Defensiva (Blue Team)**.

**Demo en vivo:** https://ian-herrera.netlify.app/

---

## Arquitectura y Decisiones Técnicas

El proyecto está construido sin frameworks pesados para priorizar velocidad de carga, mantenibilidad y control total sobre el despliegue:

* **Frontend modular:** Separación de responsabilidades en HTML5 semántico, CSS3 con variables (`style.css`) y JavaScript Vanilla (`script.js` cargado con `defer`).
* **Terminal interactiva segura:** Implementación de comandos en cliente utilizando `textContent` en lugar de `innerHTML` para prevenir inyección de código (XSS).
* **Despliegue continuo (CD):** Conectado directamente a **Netlify** desde la rama `main` con soporte nativo para formularios sin backend (Netlify Forms).

---

## Seguridad (Enfoque Blue Team)

El sitio aplica hardening a nivel de servidor mediante `netlify.toml`, inyectando cabeceras de seguridad HTTP en todas las rutas (`/*`):

* `Content-Security-Policy (CSP)`: Restringe la carga de scripts y recursos únicamente a `'self'` y tipografías de Google Fonts.
* `Strict-Transport-Security (HSTS)`: Fuerza conexiones HTTPS con `max-age=31536000; includeSubDomains; preload`.
* `X-Frame-Options: DENY` y `frame-ancestors 'none'`: Protección contra *Clickjacking*.
* `X-Content-Type-Options: nosniff`: Bloqueo de *MIME sniffing*.
* `Permissions-Policy`: Deshabilita acceso a cámara, micrófono y geolocalización bajo el principio de mínimo privilegio.

Verificación rápida desde terminal:
```bash
curl -I [https://ian-herrera.netlify.app/](https://ian-herrera.netlify.app/)