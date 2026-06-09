<template>
  <header class="portfolio-header">
    <a class="portfolio-logo" href="#">
      <span class="logo-dot"></span>
      My Portfolio
    </a>
 
    <nav class="portfolio-nav" aria-label="Navegación principal">
      <a class="nav-link active" href="#home" onclick="setActive(this)">
        <i class="ti ti-home" style="font-size:15px; vertical-align:-2px; margin-right:5px;"></i>
        Home
      </a>
      <a class="nav-link" href="#about" onclick="setActive(this)">
        <i class="ti ti-user" style="font-size:15px; vertical-align:-2px; margin-right:5px;"></i>
        About
      </a>
      <a class="nav-link" href="#gallery" onclick="setActive(this)">
        <i class="ti ti-photo" style="font-size:15px; vertical-align:-2px; margin-right:5px;"></i>
        Gallery
      </a>
      <a class="nav-link nav-cta" href="#contact" onclick="setActive(this)">
        <i class="ti ti-mail" style="font-size:15px; vertical-align:-2px; margin-right:5px;"></i>
        Contact
      </a>
    </nav>
 
  </header>
</template>

<script setup>
const props = defineProps({
    title : String,
    required: true
})
</script>