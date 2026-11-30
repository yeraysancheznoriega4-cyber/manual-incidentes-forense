<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

const escenas = [
  { de: 0.00, a: 0.22, ceja: 'Primera regla', palabra: 'no apagues.', nota: 'Apagar borra la RAM: procesos, conexiones y claves de cifrado.' },
  { de: 0.22, a: 0.46, ceja: 'Contención', palabra: 'aísla.', nota: 'Desconecta de la red, mueve a cuarentena y captura antes de decidir.' },
  { de: 0.46, a: 0.72, ceja: 'Cadena de custodia', palabra: 'preserva.', nota: 'Copia bit a bit, hash SHA-256 antes y después. Nunca el original.' },
  { de: 0.72, a: 0.97, ceja: 'Volatility 3', palabra: 'analiza.', nota: 'Del proceso sospechoso a la IP de mando y control.' }
]

const seccion = ref<HTMLElement | null>(null)
const lienzo = ref<HTMLCanvasElement | null>(null)
const progreso = ref(0)
const hayPelicula = ref(true)
const marca = ref<HTMLElement | null>(null)
const trazo = ref(0)

let frames: HTMLImageElement[] = []
let total = 0
let raf = 0
let ultimo = -1

function dibujar(i: number) {
  const c = lienzo.value, img = frames[i]
  if (!c || !img || !img.complete || !img.naturalWidth) return
  const ctx = c.getContext('2d')!
  const w = c.width, h = c.height
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
  ultimo = i
}

function ajustar() {
  const c = lienzo.value
  if (!c) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = c.clientWidth * dpr
  c.height = c.clientHeight * dpr
  ultimo = -1
}

function tick() {
  raf = 0
  const el = seccion.value
  if (el) {
    const r = el.getBoundingClientRect()
    const recorrido = r.height - window.innerHeight
    progreso.value = Math.min(1, Math.max(0, -r.top / recorrido))
    if (total) {
      const i = Math.min(total - 1, Math.round(progreso.value * (total - 1)))
      if (i !== ultimo) dibujar(i)
    }
  }
  if (marca.value) {
    const r = marca.value.getBoundingClientRect()
    trazo.value = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)))
  }
}
const pedir = () => { if (!raf) raf = requestAnimationFrame(tick) }

function estilo(e: typeof escenas[number]) {
  const p = progreso.value
  const t = (p - e.de) / (e.a - e.de)
  if (t < -0.05 || t > 1.05) return { opacity: 0, transform: 'translateY(40px) scale(.96)' }
  const entrada = Math.min(1, t / 0.25), salida = Math.min(1, (1 - t) / 0.2)
  const o = Math.max(0, Math.min(entrada, salida))
  return { opacity: o, transform: `translateY(${(1 - o) * 40}px) scale(${0.96 + o * 0.04})`, filter: `blur(${(1 - o) * 8}px)` }
}

onMounted(async () => {
  ajustar()
  try {
    const m = await fetch(withBase('/film/manifest.json')).then(r => r.json())
    total = m.count
    frames = Array.from({ length: total }, (_, i) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = withBase(`/film/f${String(i + 1).padStart(3, '0')}.webp`)
      img.onload = () => { if (i === 0 || i === ultimo) dibujar(i); pedir() }
      return img
    })
  } catch { hayPelicula.value = false }
  window.addEventListener('scroll', pedir, { passive: true })
  window.addEventListener('resize', () => { ajustar(); pedir() })
  pedir()
})
onBeforeUnmount(() => { window.removeEventListener('scroll', pedir); cancelAnimationFrame(raf) })
</script>

<template>
  <div class="cine">
    <!-- Película con scroll -->
    <section ref="seccion" class="cine-film">
      <div class="cine-stage">
        <canvas v-show="hayPelicula" ref="lienzo" class="cine-canvas" />
        <img v-if="!hayPelicula" class="cine-canvas" :src="withBase('/img/soc.webp')" alt="" />
        <div class="cine-vineta" />
        <div v-for="e in escenas" :key="e.palabra" class="cine-escena" :style="estilo(e)">
          <span class="cine-ceja">{{ e.ceja }}</span>
          <h2 class="cine-palabra">{{ e.palabra }}</h2>
          <p class="cine-nota">{{ e.nota }}</p>
        </div>
        <div class="cine-barra"><span :style="{ transform: `scaleX(${progreso})` }" /></div>
        <div class="cine-scroll" :style="{ opacity: progreso < 0.04 ? 1 : 0 }">↓ Desplázate</div>
      </div>
    </section>

    <!-- Marquesina -->
    <div class="cine-marquesina" aria-hidden="true">
      <div>
        <span v-for="n in 2" :key="n">NIST SP 800-61 ✦ RFC 3227 ✦ UNE 71506 ✦ ISO/IEC 27037 ✦ RGPD 72 h ✦ CADENA DE CUSTODIA ✦ SHA-256 ✦ VOLATILITY 3 ✦&nbsp;</span>
      </div>
    </div>

    <!-- Logotipo vectorial -->
    <section ref="marca" class="cine-marca">
      <svg viewBox="0 0 1000 300" role="img" aria-label="DFIR">
        <text x="500" y="235" text-anchor="middle" class="cine-marca-txt"
              :style="{ strokeDashoffset: 2400 - trazo * 2400, fillOpacity: Math.max(0, trazo - 0.75) * 4 * 0.12 }">DFIR</text>
        <g class="cine-nodos" :style="{ opacity: trazo }">
          <rect v-for="(x, i) in [118, 118, 330, 330, 520, 520, 690, 690, 880, 880]" :key="i"
                :x="x - 5" :y="(i % 2 ? 222 : 52) - 5" width="10" height="10" />
          <line x1="118" y1="57" x2="330" y2="57" /><line x1="520" y1="57" x2="880" y2="57" />
        </g>
      </svg>
      <p class="cine-marca-sub">Digital Forensics &amp; Incident Response</p>
    </section>

    <!-- CTA final -->
    <section class="cine-cta">
      <div class="cine-cta-lado">
        <strong>Manual DFIR</strong>
        <p>Guía práctica para detectar, contener e investigar un incidente sin destruir la evidencia. Proyecto del módulo Sistemas Operativos en Red.</p>
      </div>
      <div class="cine-cta-centro">
        <span class="cine-ceja">Elige tu ruta</span>
        <h2 class="cine-cta-titulo">DFIR</h2>
        <div class="cine-cta-botones">
          <a class="cine-btn cine-btn-1" :href="withBase('/respuesta/ciclo-respuesta')">Respuesta</a>
          <a class="cine-btn cine-btn-2" :href="withBase('/forense/adquisicion-evidencias')">Forense</a>
        </div>
        <img class="cine-cta-objeto" :src="withBase('/img/hero.webp')" alt="" />
      </div>
      <ul class="cine-cta-lado cine-cta-lista">
        <li><a :href="withBase('/respuesta/ciclo-respuesta')">Ciclo NIST</a><span>4 fases</span></li>
        <li><a :href="withBase('/respuesta/contencion')">Contención</a><span>aislar, no apagar</span></li>
        <li><a :href="withBase('/forense/adquisicion-evidencias')">Evidencias</a><span>hash + custodia</span></li>
        <li><a :href="withBase('/forense/analisis-memoria')">Memoria</a><span>Volatility 3</span></li>
      </ul>
    </section>
  </div>
</template>
