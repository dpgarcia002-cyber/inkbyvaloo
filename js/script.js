
// =========================================
// Nombre: Diana García
// Asignatura: Programación de Apps y desarrollo web
// Proyecto: PANKOS
// Entregables 4 y 5
// =========================================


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
