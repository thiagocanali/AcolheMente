<script setup lang="ts">
function returnToStart(event: MouseEvent) {
  // Let the browser handle modified or non-primary clicks normally.
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
  document.getElementById('inicio')?.focus({ preventScroll: true })
}
</script>

<template>
  <footer class="site-footer section-wrap">
    <a class="brand footer-brand" href="#inicio" aria-label="AcolheMente, voltar ao início" @click="returnToStart">
      <span class="brand-mark" aria-hidden="true">✳</span>
      <span class="brand-name">acolhe<span>mente</span></span>
    </a>
    <p>Cuidado que aproxima.</p>
    <span class="footer-copy">© {{ new Date().getFullYear() }} AcolheMente. Projeto em desenvolvimento.</span>
  </footer>
</template>
