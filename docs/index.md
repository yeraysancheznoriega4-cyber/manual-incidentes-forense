---
layout: home

hero:
  name: "Manual DFIR"
  text: "Respuesta ante incidentes e informática forense"
  tagline: "Detectar, contener, investigar y documentar un incidente de seguridad sin destruir la evidencia."
  image:
    src: /img/hero.webp
    alt: Laboratorio forense
  actions:
    - theme: brand
      text: Empezar por la respuesta
      link: /respuesta/ciclo-respuesta
    - theme: alt
      text: Ir a forense
      link: /forense/adquisicion-evidencias

features:
  - icon: 🛡️
    title: Ciclo NIST SP 800-61
    details: Preparación, detección, contención, erradicación, recuperación y lecciones aprendidas.
    link: /respuesta/ciclo-respuesta
    linkText: Ver el ciclo
  - icon: 🔗
    title: Cadena de custodia
    details: Cómo adquirir evidencias con hash y registro para que sean válidas.
    link: /forense/adquisicion-evidencias
    linkText: Adquirir evidencias
  - icon: 🧠
    title: Orden de volatilidad
    details: Qué recoger primero (RAM, red, procesos) antes de apagar un equipo.
    link: /forense/analisis-memoria
    linkText: Analizar la RAM
---

<div class="home-banner">
  <img src="/img/soc.webp" alt="Centro de operaciones de seguridad">
  <div class="home-banner-text">
    <h2>Del aviso a la evidencia</h2>
    <p>Este manual recorre el trabajo de un equipo de respuesta: detectar el incidente, contenerlo sin destruir pruebas y documentar cada paso para que la evidencia sea válida.</p>
  </div>
</div>
