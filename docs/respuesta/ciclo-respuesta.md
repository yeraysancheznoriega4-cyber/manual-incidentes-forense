# Ciclo de respuesta ante incidentes

<img class="page-banner" src="/img/soc.webp" alt="Centro de operaciones de seguridad">

Un **incidente de seguridad** es cualquier evento que compromete la confidencialidad, integridad o disponibilidad de un sistema: un ransomware, una cuenta robada, una fuga de datos o un servidor caído por un ataque DoS. El marco de referencia más usado es la guía **NIST SP 800-61**, que divide la gestión en cuatro fases.

![Ciclo de respuesta NIST](/capturas/ciclo-nist.png)

## 1. Preparación

Todo lo que se hace **antes** del incidente:

- Equipo de respuesta (CSIRT) con roles definidos y contactos de escalado.
- Inventario de activos, copias de seguridad probadas y relojes sincronizados por NTP.
- Registros centralizados (syslog, SIEM) con retención suficiente.
- Kit forense listo: USB con herramientas, discos de destino, bloqueadores de escritura.

## 2. Detección y análisis

Confirmar que el evento es realmente un incidente y medir su alcance.

```bash
# Inicios de sesión fallidos en Linux
sudo grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head

# Conexiones establecidas y proceso asociado
sudo ss -tnp state established
```

```powershell
# Windows: eventos de inicio de sesión fallido (4625)
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
```

::: info Indicadores de compromiso (IoC)
Un IoC es una huella técnica de un ataque: un hash de malware, una IP de mando y control, un dominio o una clave de registro. Se documentan para buscarlos en el resto de equipos.
:::

## 3. Contención, erradicación y recuperación

Se detalla en [Clasificación y contención](./contencion). Si durante la erradicación aparecen nuevos indicios, se **vuelve a la fase de análisis** (la flecha de retorno del diagrama).

## 4. Lecciones aprendidas

Reunión posterior (*post-mortem*) en un plazo de 1–2 semanas: qué pasó, cronología, qué funcionó, qué falló y qué medidas se adoptan. Sin esta fase el incidente se repetirá.

::: tip Notificación obligatoria
En España, si hay datos personales afectados, el RGPD obliga a notificar a la AEPD en un máximo de **72 horas**. INCIBE-CERT atiende a ciudadanos y empresas (teléfono 017).
:::
