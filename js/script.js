

// =========================================
// Nombre: Diana García
// Asignatura: Programación de Apps y desarrollo web
// Proyecto: PANKOS
// Entregables 4 y 5
// =========================================


// =========================================
// CATÁLOGO DE PRODUCTOS PANKOS
// =========================================

const productos = [
  {
    id: 1,
    nombre: "Boneless Crunch",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Una combinación llena de sabor, con una cubierta inspirada en los boneless: crujiente por fuera y con un toque de salsa BBQ.",
    imagen: "img/BONELESS.png",
    precio: 70
  },
  {
    id: 2,
    nombre: "Cheetos Explosion",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Cubierta con Cheetos Puffs triturados que aportan un intenso sabor a queso, un toque saladito y mucha textura crujiente.",
    imagen: "img/CHEETOS POOFS.png",
    precio: 65
  },
  {
    id: 3,
    nombre: "Choco Almond Dream",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Una combinación dulce de chocolate y almendras, con un sabor chocolatoso y pequeños trocitos crujientes que hacen cada mordida especial.",
    imagen: "img/CHOCO-ALMENDRA.png",
    precio: 80
  },
  {
    id: 4,
    nombre: "Dorito Power",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Cubierta con Doritos triturados, que le dan un sabor intenso a queso, un toque especiado y una textura extra crujiente.",
    imagen: "img/DORITOS.png",
    precio: 65
  },
  {
    id: 5,
    nombre: "Elotito Lovers",
    categoria: "clasicas",
    etiqueta: "Clásicas",
    descripcion: "Inspirada en el tradicional elote mexicano, con el sabor del maíz, mayonesa, queso y un toque de chile para darle ese estilo callejero.",
    imagen: "img/ELOTE.png",
    precio: 55
  },
  {
    id: 6,
    nombre: "Flamin' Fire",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Para los amantes del picante: cubierta con Flamin' Hot, con un sabor enchiloso, ligeramente ácido y una textura muy crujiente.",
    imagen: "img/FLAMINHOT.png",
    precio: 65
  },
  {
    id: 7,
    nombre: "Strawberry Kiss",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Una opción dulce con delicioso sabor a fresa, ideal para quienes disfrutan los antojos frutales y llenos de dulzura.",
    imagen: "img/FRESA.png",
    precio: 70
  },
  {
    id: 8,
    nombre: "Canela Cloud",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Una combinación de leche condensada y canela que aporta un sabor cremosito, dulce y con ese toque de postre casero.",
    imagen: "img/LECHERA Y CANELA.png",
    precio: 70
  },
  {
    id: 9,
    nombre: "Marshmallow Sweet",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Una versión dulce con malvaviscos suaves y esponjositos, perfecta para disfrutar un antojo con mucho sabor a dulce.",
    imagen: "img/MALVAVISCO.png",
    precio: 70
  },
  {
    id: 10,
    nombre: "Matcha Paradise",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Con el característico sabor del matcha, ligeramente herbal y dulce, una opción diferente para quienes quieren probar algo original.",
    imagen: "img/MATCHA.png",
    precio: 80
  },
  {
    id: 11,
    nombre: "Mix Party",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Una mezcla de sabores y texturas para quienes quieren disfrutar algo diferente. Una combinación especial en cada mordida.",
    imagen: "img/MIXTA.png",
    precio: 70
  },
  {
    id: 12,
    nombre: "Nutella Heaven",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Con el inconfundible sabor de Nutella, una mezcla cremosa de chocolate y avellana que encanta a todos los amantes de lo dulce.",
    imagen: "img/NUTELLA.png",
    precio: 85
  },
  {
    id: 13,
    nombre: "Oreo Cookie Crush",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Con galletas Oreo trituradas que aportan un delicioso sabor a chocolate y una textura crujiente, perfecta para los fans de esta galleta.",
    imagen: "img/OREO.png",
    precio: 75
  },
  {
    id: 14,
    nombre: "Panko Classic",
    categoria: "clasicas",
    etiqueta: "Clásicas",
    descripcion: "Nuestra versión tradicional con una cubierta de panko doradito, ligero y extra crujiente. El sabor clásico que nunca falla.",
    imagen: "img/PANKO.png",
    precio: 55
  },
  {
    id: 15,
    nombre: "Potato Crunch",
    categoria: "clasicas",
    etiqueta: "Clásicas",
    descripcion: "Con una cubierta de trocitos de papa que le dan un toque saladito y una textura dorada y crujiente en cada mordida.",
    imagen: "img/PAPA.png",
    precio: 55
  },
  {
    id: 16,
    nombre: "Ramen Street",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Inspirada en los antojos coreanos, con una cubierta de ramen crujiente que aporta un sabor saladito y una textura diferente.",
    imagen: "img/RAMEN.png",
    precio: 65
  },
  {
    id: 17,
    nombre: "Red Velvet Love",
    categoria: "dulces",
    etiqueta: "Dulces",
    descripcion: "Una opción inspirada en el famoso pastel red velvet, con un sabor dulce, suave y ligeramente achocolatado.",
    imagen: "img/REDVELVET.png",
    precio: 85
  },
  {
    id: 18,
    nombre: "Ruffles English Style",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Cubierta con Ruffles de salsa inglesa trituradas, con un sabor saladito, especiado y ligeramente ácido que le da mucha personalidad.",
    imagen: "img/RUFFLES SALSA INGLESA.png",
    precio: 65
  },
  {
    id: 19,
    nombre: "Suizo Melt",
    categoria: "clasicas",
    etiqueta: "Clásicas",
    descripcion: "Una combinación de salchicha y queso con una cubierta doradita y crujiente. Ideal para quienes aman los sabores clásicos.",
    imagen: "img/suizo.png",
    precio: 60
  },
  {
    id: 20,
    nombre: "Blue Takis Boom",
    categoria: "especiales",
    etiqueta: "Especiales",
    descripcion: "Cubierta con Takis azules triturados, con ese característico sabor acidito, picante y una textura extra crujiente.",
    imagen: "img/TAKIS AZULES.png",
    precio: 65
  }
];


document.addEventListener("DOMContentLoaded", () => {


  // =========================================
  // MENÚ DESPLEGABLE PARA CELULARES
  // =========================================

  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-nav");

  if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Abrir menú" : "Cerrar menú"
      );

      menuButton.classList.toggle("is-open", !isOpen);

      mobileMenu.hidden = isOpen;

    });


    // CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN

    mobileMenu.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        mobileMenu.hidden = true;

        menuButton.classList.remove("is-open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

        menuButton.setAttribute(
          "aria-label",
          "Abrir menú"
        );

      });

    });

  }


  // =========================================
  // MOSTRAR PRODUCTOS EN LA PÁGINA
  // =========================================

  const productGrid = document.querySelector("#product-grid");
  const categoryButtons = document.querySelectorAll(".category-pill");

  function mostrarProductos(categoriaSeleccionada = "todos") {

    if (!productGrid) return;

    const productosFiltrados = categoriaSeleccionada === "todos"
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaSeleccionada);

    productGrid.innerHTML = productosFiltrados.map((producto) => `
      <article class="product-card" data-category="${producto.categoria}">

        <img
          src="${producto.imagen}"
          alt="${producto.nombre}"
          loading="lazy">

        <h3>${producto.nombre}</h3>

        <p>${producto.descripcion}</p>

        <p class="product-price">
          ${producto.precio.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN"
          })}
        </p>

      </article>
    `).join("");

  }

  // MOSTRAR TODOS LOS PRODUCTOS AL CARGAR LA PÁGINA
  mostrarProductos();

  // FILTRAR POR CLÁSICAS, ESPECIALES Y DULCES
  categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const categoria = button.dataset.category;

      categoryButtons.forEach((categoryButton) => {
        categoryButton.classList.remove("is-active");
        categoryButton.setAttribute("aria-selected", "false");
      });

      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");

      mostrarProductos(categoria);

    });

  });


  // =========================================
  // REPRODUCCIÓN DEL VIDEO
  // =========================================

  const videoCards =
    document.querySelectorAll("[data-video-card]");

  const hoverAvailable = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );


  // ACTUALIZAR BOTÓN DEL VIDEO

  function updateVideoButton(card, isPlaying) {

    const button =
      card.querySelector("[data-video-toggle]");

    const label =
      card.querySelector("[data-toggle-text]");

    const icon =
      card.querySelector("[data-toggle-icon]");

    if (!button || !label || !icon) return;

    button.setAttribute(
      "aria-pressed",
      String(isPlaying)
    );

    button.setAttribute(
      "aria-label",
      isPlaying ? "Pausar video" : "Reproducir video"
    );

    label.textContent =
      isPlaying ? "Pausar video" : "Reproducir video";

    icon.textContent = isPlaying ? "Ⅱ" : "▶";

  }


  // REPRODUCIR VIDEO

  async function playVideo(card) {

    const video =
      card.querySelector("[data-hover-video]");

    if (!video) return;

    video.muted = true;

    try {

      await video.play();

      card.classList.add("is-playing");

      updateVideoButton(card, true);

    } catch (error) {

      console.warn(
        "No se pudo reproducir el video:",
        error
      );

      updateVideoButton(card, false);

    }

  }


  // PAUSAR VIDEO

  function pauseVideo(card, restart = false) {

    const video =
      card.querySelector("[data-hover-video]");

    if (!video) return;

    video.pause();

    if (restart && video.readyState >= 1) {

      video.currentTime = 0;

    }

    card.classList.remove("is-playing");

    updateVideoButton(card, false);

  }


  // CONFIGURACIÓN DE CADA TARJETA

  videoCards.forEach((card) => {

    const video =
      card.querySelector("[data-hover-video]");

    const button =
      card.querySelector("[data-video-toggle]");

    if (!video) return;

    updateVideoButton(card, false);


    // REPRODUCIR AL PASAR EL CURSOR

    card.addEventListener("pointerenter", (event) => {

      if (
        hoverAvailable.matches &&
        event.pointerType === "mouse"
      ) {

        playVideo(card);

      }

    });


    // PAUSAR AL SALIR EL CURSOR

    card.addEventListener("pointerleave", (event) => {

      if (
        hoverAvailable.matches &&
        event.pointerType === "mouse"
      ) {

        pauseVideo(card, true);

      }

    });


    // CONTROL DEL VIDEO EN CELULARES

    if (button) {

      button.addEventListener("click", () => {

        if (video.paused) {

          playVideo(card);

        } else {

          pauseVideo(card);

        }

      });

    }


    // ACTUALIZAR CUANDO TERMINE EL VIDEO

    video.addEventListener("ended", () => {

      updateVideoButton(card, false);

    });

  });

});
