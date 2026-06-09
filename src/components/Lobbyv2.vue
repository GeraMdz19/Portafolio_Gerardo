<template>
  <body>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <div class="full" id="home">
      <h1 class="welcome">Bienvenidos a mi Portafolio</h1>
      <h6 class="profession">Desarrollador Web & Diseñador UX/UI</h6>
      <div class="caja" id="about">
        <div class="foto">
          <img :src="miFoto" alt="miFoto" />
        </div>

        <div class="text-center">
          <h2>Sobre mi</h2>
          <p>
            Mi nombre es Gerardo Fonseca Mendoza, tengo 19 años y soy estudiante
          </p>
          <p>
            de la Universidad Tecnológica de la Riviera Maya, soy de Cozumel,
          </p>
          <p>
            Quintana Roo; soy fanatico del dibujo, música en ingles, español,
          </p>
          <p>coreano y más, me gusta el ejercicio.</p>
          <p>
            Soy una persona optimista, realista, amable, y capaz de lidiar
            situaciones.
          </p>
        </div>
      </div>
    </div>

    <h3 class="name">Galeria de Proyectos</h3>

    <div class="galeria" id="gallery">
      <div class="tarjeta">
        <img :src="catalogo" alt="catalogo" />
        <p>Tu Catálogo Laura</p>
        <p>Proyecto de Marketing Digital, donde se llevó el manejo de Redes Sociales y Publicidad de un negocio pequeño</p>
      </div>

      <div class="tarjeta">
        <img :src="cafeserver" alt="cafeserver" />
        <p>Tu Café Con Estilo</p>
        <p>Pagina Web diseñada para una cafetería donde se experimentó con cambios de diseño visual en la página web</p>
      </div>

      <div class="tarjeta">
        <img :src="yofigma" alt="yofigma" />
        <p>Pagina Personal</p>
        <p>Pagina diseñada en Figma, donde se presentaban temas personales y profesionales</p>
      </div>

      <div class="tarjeta">
        <img :src="capcut" alt="capcut" />
        <p>Edición de Video</p>
        <p>Producción de un video introductorio para nuevos maestros a la universidad, sirvió de proyecto para las horas becarias</p>
      </div>

      <div class="tarjeta">
        <img :src="tazas" alt="tazas" />
        <p>Tienda de Tazas</p>
        <p>Pagina web diseñada tipo mercado libre para la venta de tazas y productos de bebida</p>
      </div>

      <div class="tarjeta">
        <img :src="dibujo" alt="dibujo" />
        <p>Dibujo Digital</p>
        <p>Proyecto Personal de Dibujo Digital, sin comisiones solo aprednizaje y mejora en la habilidad propia.</p>
      </div>
    </div>
<p> </p>
<p> </p>
    <div class="form-container" id="contact">
      <h1>Contacto</h1>
      <div class="divider"></div>

      <div class="formu">
        <form>
          <div class="form-group">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" name="nombre" />
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" />
          </div>

          <div class="form-group">
            <label for="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje"></textarea>
          </div>

          <button type="submit">Enviar Mensaje</button>
        </form>
      </div>
    </div>
<p> </p>
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>About us</h4>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio
            doloremque porro molestias temporibus omnis...
          </p>
        </div>

        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About me</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>Email: gerry.fonci@gmail.com</li>
            <li>Phone: (987) 111 9075</li>
            <li>Adress: Playa del Carmen, MX</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; 2026. By Gerardo Fonseca. All rights reserved.
      </div>
    </footer>
  </body>
</template>

<script setup>
import miFoto from "../assets/foto.png";
import catalogo from "../assets/tucatalogo.jpg";
import cafeserver from "../assets/cafeserver.jpg";
import yofigma from "../assets/yofigma.jpg";
import capcut from "../assets/capcut.jpg";
import tazas from "../assets/tazas.jpg";
import dibujo from "../assets/dibujo.jpeg";
function setActive(el) {
  document
    .querySelectorAll(".nav-link")
    .forEach((link) => link.classList.remove("active"));
  el.classList.add("active");
}
</script>
