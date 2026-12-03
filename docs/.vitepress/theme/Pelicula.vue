<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

// Fotogramas generados con Google Flow (Nano Banana 2.1)
const escenas = [
  { img: 'alerta',    hora: '02:47', titulo: 'Alerta',     sub: 'Algo no cuadra en el servidor.' },
  { img: 'analista',  hora: '02:51', titulo: 'Incidente',  sub: 'Confirmar antes de actuar.' },
  { img: 'aisla',     hora: '02:58', titulo: 'Aísla',      sub: 'Desconectar. Nunca apagar.' },
  { img: 'preserva',  hora: '03:40', titulo: 'Preserva',   sub: 'Copia bit a bit. Hash antes y después.' },
  { img: 'analiza',   hora: '05:15', titulo: 'Analiza',    sub: 'La memoria no miente.' },
  { img: 'recupera',  hora: '07:12', titulo: 'Recupera',   sub: 'Y lo que se aprende, se documenta.' }
]

const seccion = ref<HTMLElement | null>(null)
const marca = ref<HTMLElement | null>(null)
const s = ref(0)      // posición en escenas (0..N)
const trazo = ref(0)
let raf = 0

const clamp = (v: number) => Math.min(1, Math.max(0, v))

function tick() {
  raf = 0
  const el = seccion.value
  if (el) {
    const r = el.getBoundingClientRect()
    s.value = clamp(-r.top / (r.height - innerHeight)) * escenas.length
  }
  if (marca.value) {
    const r = marca.value.getBoundingClientRect()
    trazo.value = clamp((innerHeight - r.top) / (innerHeight * 0.9))
  }
}
const pedir = () => { if (!raf) raf = requestAnimationFrame(tick) }

const imgEstilo = (i: number) => {
  const t = s.value - i
  return { opacity: i === 0 ? 1 : clamp((t + 0.25) / 0.35), transform: `scale(${1.04 + 0.14 * clamp((t + 0.25) / 1.25)})` }
}
const txtEstilo = (i: number) => {
  const t = s.value - i
  const o = Math.min(clamp((t - 0.02) / 0.18), clamp((0.95 - t) / 0.15))
  return { opacity: o, transform: `translateY(${(1 - o) * 30}px)`, filter: `blur(${(1 - o) * 6}px)` }
}

onMounted(() => {
  addEventListener('scroll', pedir, { passive: true })
  addEventListener('resize', pedir)
  pedir()
})
onBeforeUnmount(() => { removeEventListener('scroll', pedir); removeEventListener('resize', pedir); cancelAnimationFrame(raf) })
</script>

<template>
  <div class="cine">
    <section ref="seccion" class="cine-film" :style="{ height: escenas.length * 110 + 'vh' }">
      <div class="cine-stage">
        <img v-for="(e, i) in escenas" :key="e.img" class="cine-foto" :src="withBase(`/img/${e.img}.webp`)"
             :alt="e.titulo" :style="{ ...imgEstilo(i), zIndex: i }" :loading="i < 2 ? 'eager' : 'lazy'" />
        <div class="cine-vineta" />
        <div v-for="(e, i) in escenas" :key="e.titulo" class="cine-escena" :style="txtEstilo(i)">
          <span class="cine-hora">{{ String(i + 1).padStart(2, '0') }} — {{ e.hora }}</span>
          <h2 class="cine-titulo">{{ e.titulo }}</h2>
          <p class="cine-sub">{{ e.sub }}</p>
        </div>
        <div class="cine-barra"><span :style="{ transform: `scaleX(${s / escenas.length})` }" /></div>
        <div class="cine-scroll" :style="{ opacity: s < 0.15 ? 1 : 0 }">Desplázate</div>
      </div>
    </section>

    <div class="cine-marquesina" aria-hidden="true">
      <div>
        <span v-for="n in 2" :key="n">NIST SP 800-61 · RFC 3227 · UNE 71506 · ISO/IEC 27037 · RGPD 72 h · Cadena de custodia · SHA-256 · Volatility 3 ·&nbsp;</span>
      </div>
    </div>

    <section ref="marca" class="cine-marca">
      <svg viewBox="0 0 1000 300" role="img" aria-label="DFIR">
        <text x="500" y="235" text-anchor="middle" class="cine-marca-txt"
              :style="{ strokeDashoffset: 2600 - trazo * 2600, fillOpacity: Math.max(0, trazo - 0.75) * 4 }">DFIR</text>
      </svg>
      <p class="cine-marca-sub"><em>Digital Forensics &amp; Incident Response</em></p>
    </section>

    <section class="cine-cta" :style="{ backgroundImage: `linear-gradient(rgba(5,7,12,.72), rgba(5,7,12,.92)), url(${withBase('/img/recupera.webp')})` }">
      <div class="cine-cta-lado">
        <strong>Manual DFIR</strong>
        <p>Guía práctica para detectar, contener e investigar un incidente sin destruir la evidencia. Proyecto del módulo Sistemas Operativos en Red.</p>
      </div>
      <div class="cine-cta-centro">
        <span class="cine-hora">Elige tu ruta</span>
        <h2 class="cine-cta-titulo">Empieza aquí.</h2>
        <div class="cine-cta-botones">
          <a class="cine-btn cine-btn-1" :href="withBase('/respuesta/ciclo-respuesta')">Respuesta</a>
          <a class="cine-btn cine-btn-2" :href="withBase('/forense/adquisicion-evidencias')">Forense</a>
        </div>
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
