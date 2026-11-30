# Análisis de memoria

<img class="page-banner" src="/img/memoria.webp" alt="Análisis de un módulo de memoria RAM">

La RAM contiene lo que no está en el disco: procesos en ejecución, conexiones activas, contraseñas en claro, claves de cifrado y malware *fileless*.

## Captura de memoria

```bash
# Linux con LiME (módulo del kernel)
sudo insmod lime.ko "path=/mnt/usb/ram.lime format=lime"
```

```powershell
# Windows con WinPmem, ejecutado desde el USB forense
.\winpmem_mini_x64.exe E:\caso-001\ram.raw
```

::: info Herramientas desde USB
Ejecuta las herramientas desde un medio externo y guarda la salida en él. Escribir en el disco del equipo investigado puede sobrescribir evidencia.
:::

## Análisis con Volatility 3

<div class="dos-columnas">
  <img src="/capturas/volatilidad-memoria.png" alt="Volatility pslist y netscan">
  <div>
    <h3>Del proceso a la conexión</h3>
    <p><code>windows.pslist</code> lista los procesos con su padre (PPID). Un <code>svch0st.exe</code> hijo de PowerShell es anómalo: el <code>svchost.exe</code> legítimo siempre cuelga de <code>services.exe</code>.</p>
    <p><code>windows.netscan</code> relaciona el PID con la conexión externa, que pasa a ser un IoC para bloquear y buscar en el resto de la red.</p>
  </div>
</div>

```bash
vol -f ram.lime windows.pslist     # procesos
vol -f ram.lime windows.pstree     # árbol padre-hijo
vol -f ram.lime windows.netscan    # conexiones de red
vol -f ram.lime windows.cmdline    # línea de comandos de cada proceso
vol -f ram.lime windows.malfind    # código inyectado
```

## Línea temporal

El resultado final del análisis es una **cronología** que une memoria, disco y logs:

| Hora | Evento | Fuente |
|---|---|---|
| 10:15 | Correo con adjunto `.docm` abierto | Logs de correo |
| 10:17 | Macro lanza `powershell.exe` | Evento 4688 |
| 10:18 | Se crea `svch0st.exe` y conecta a 185.220.101.7 | RAM (Volatility) |
| 10:40 | Aislamiento del equipo | Acta del CSIRT |
