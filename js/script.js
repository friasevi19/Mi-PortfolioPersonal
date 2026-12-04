document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const botonMenu = document.querySelector(".menu-toggle");
    const navegacion = document.querySelector("header nav");
    const botonTema = document.getElementById("tema-toggle");

    const claveTema = "portfolio-tema";

    // =====================================
    // MENÚ MÓVIL
    // =====================================

    if (botonMenu && navegacion) {

        botonMenu.addEventListener("click", () => {

            const abierto = navegacion.classList.toggle("activo");

            botonMenu.setAttribute("aria-expanded", String(abierto));

            const icono = botonMenu.querySelector("i");

            if (icono) {
                icono.classList.toggle("fa-bars", !abierto);
                icono.classList.toggle("fa-xmark", abierto);
            }
        });

        navegacion.querySelectorAll("a").forEach(enlace => {

            enlace.addEventListener("click", () => {

                navegacion.classList.remove("activo");

                botonMenu.setAttribute("aria-expanded", "false");

                const icono = botonMenu.querySelector("i");

                if (icono) {
                    icono.classList.add("fa-bars");
                    icono.classList.remove("fa-xmark");
                }
            });
        });
    }

    // =====================================
    // MODO CLARO Y OSCURO
    // =====================================

    function aplicarTema(tema) {

        const oscuro = tema === "oscuro";

        document.body.classList.toggle("modo-oscuro", oscuro);

        if (botonTema) {

            const icono = botonTema.querySelector("i");

            botonTema.setAttribute("aria-pressed", String(oscuro));

            botonTema.setAttribute(
                "aria-label",
                oscuro ? "Activar modo claro" : "Activar modo oscuro"
            );

            botonTema.setAttribute(
                "title",
                oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
            );

            if (icono) {
                icono.classList.toggle("fa-sun", oscuro);
                icono.classList.toggle("fa-moon", !oscuro);
            }
        }
    }

    // RECUPERAR TEMA GUARDADO

    let temaGuardado = "claro";

    try {
        temaGuardado = localStorage.getItem(claveTema) || "claro";
    } catch (error) {
        console.warn("No se pudo recuperar el tema.", error);
    }

    aplicarTema(temaGuardado);

    // =====================================
    // EVENTO DEL BOTÓN
    // =====================================

    if (botonTema) {

        botonTema.addEventListener("click", () => {

            const oscuro = document.body.classList.contains("modo-oscuro");

            const nuevoTema = oscuro ? "claro" : "oscuro";

            aplicarTema(nuevoTema);

            try {
                localStorage.setItem(claveTema, nuevoTema);
            } catch (error) {
                console.warn("No se pudo guardar el tema.", error);
            }

        });

    } else {
        console.error("No se encontró el botón tema-toggle en el HTML.");
    }

});
//verificamos si el navegador admite Service workers
if ("serviceWorker" in navigation) {

    //esperamos a que lla pag. termine de cargar
    window.addEventListener("load", () => {

        //registramos el service worker
        navigator.serviceWorker.register("./sw.js")

            //si se registra correctamente
            .then((registro)=>{
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })

            //si ocurre algun error
            .catch((error) =>{
                console.error("Error al registrar el Service Worker", error);
            });

    });
}

