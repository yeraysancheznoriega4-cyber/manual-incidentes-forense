# Adquisición de evidencias

<img class="page-banner" src="/img/adquisicion.webp" alt="Clonado forense con bloqueador de escritura">

La informática forense busca obtener evidencias digitales de forma que sean **íntegras, reproducibles y admisibles**. La norma de referencia en España es la **UNE 71506** y, a nivel internacional, la **RFC 3227** y la ISO/IEC 27037.

## Orden de volatilidad (RFC 3227)

Se recoge primero lo que antes desaparece:

1. Registros y caché de CPU
2. Memoria RAM, tabla de procesos y conexiones de red
3. Archivos temporales
4. Disco duro
5. Logs remotos y copias de seguridad

## Clonado bit a bit del disco

<div class="dos-columnas">
  <img src="/capturas/adquisicion-dd.png" alt="Adquisición forense con dcfldd">
  <div>
    <h3>Imagen forense con hash</h3>
    <p>Primero se pone el dispositivo en <strong>solo lectura</strong> (o se usa un bloqueador de escritura hardware). Después se hace una copia bit a bit con <code>dcfldd</code>, que calcula el hash mientras copia.</p>
    <p>Por último se recalcula el SHA-256 de la imagen: si coincide con el del original, se demuestra que la copia es idéntica. <strong>Siempre se trabaja sobre la copia</strong>, nunca sobre el original.</p>
  </div>
</div>

```bash
# 1. Identificar el disco y ponerlo en solo lectura
lsblk -o NAME,SIZE,MODEL,SERIAL
sudo blockdev --setro /dev/sdb

# 2. Imagen bit a bit con hash
sudo dcfldd if=/dev/sdb of=evidencia.dd hash=sha256 hashlog=evidencia.sha256 bs=4M

# 3. Verificar integridad
sha256sum evidencia.dd
```

::: warning Hash antes y después
Si el hash de la copia no coincide con el del original, la evidencia pierde validez. Anota ambos valores en el acta.
:::

## Cadena de custodia

Documento que registra **quién, cuándo, dónde y por qué** ha tenido la evidencia en cada momento:

| Campo | Ejemplo |
|---|---|
| Nº de evidencia | EV-2026-001 |
| Descripción | Disco SSD 256 GB, S/N S4EVNX0N123 |
| Hash SHA-256 | 9f2c1a7e…e41b |
| Recogida por | Analista A, 28/11/2026 11:02 |
| Entregada a | Laboratorio, 28/11/2026 13:30 |

::: tip Fotografía todo
Fotografía el equipo, la pantalla y las conexiones antes de tocar nada. Es parte de la evidencia.
:::
