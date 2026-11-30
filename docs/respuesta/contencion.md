# Clasificación y contención

<img class="page-banner" src="/img/contencion.webp" alt="Equipo comprometido aislado en cuarentena">

## Clasificación por severidad

| Nivel | Ejemplo | Tiempo de respuesta |
|---|---|---|
| Crítico | Ransomware cifrando servidores | Inmediato |
| Alto | Cuenta de administrador comprometida | < 1 h |
| Medio | Malware aislado en un puesto | < 4 h |
| Bajo | Escaneo de puertos desde Internet | < 24 h |

## Estrategias de contención

<div class="dos-columnas">
  <img src="/capturas/volatilidad-memoria.png" alt="Proceso sospechoso detectado en memoria">
  <div>
    <h3>Aislar, no apagar</h3>
    <p>En la captura se ve un proceso <code>svch0st.exe</code> (con un cero) lanzado desde PowerShell y conectado a una IP externa. La reacción instintiva es apagar el equipo, pero eso <strong>destruye la memoria RAM</strong>, donde está el proceso, la conexión y posiblemente la clave de cifrado.</p>
    <p>Lo correcto es <strong>aislar de la red</strong> (desconectar cable, mover a VLAN de cuarentena o aislar desde el EDR), capturar la memoria y después decidir.</p>
  </div>
</div>

::: warning No apagues el equipo comprometido
Apagar borra la evidencia volátil. Desconéctalo de la red y deja que el equipo forense capture la RAM primero.
:::

### Contención a corto plazo

```bash
# Bloquear la IP de mando y control en el cortafuegos (Linux)
sudo iptables -I OUTPUT -d 185.220.101.7 -j DROP
sudo iptables -I INPUT  -s 185.220.101.7 -j DROP

# Bloquear una cuenta comprometida
sudo usermod -L usuario_comprometido
```

```powershell
# Windows / Active Directory
Disable-ADAccount -Identity usuario_comprometido
New-NetFirewallRule -DisplayName "Bloqueo C2" -Direction Outbound -RemoteAddress 185.220.101.7 -Action Block
```

## Erradicación y recuperación

1. Eliminar el malware y la persistencia (servicios, tareas programadas, claves `Run`).
2. Cambiar todas las credenciales expuestas.
3. Parchear la vulnerabilidad de entrada.
4. Restaurar desde copias **verificadas como limpias** y monitorizar reforzadamente.
