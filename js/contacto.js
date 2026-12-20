
document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formulario-contacto");
    const estado = document.getElementById("estado-formulario");

    if (!formulario || !estado) return;

    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        const boton = formulario.querySelector(".btn-enviar");

        boton.disabled = true;
        boton.textContent = "Enviando...";
        estado.textContent = "";

        try {

            const respuesta = await fetch(
                "https://formspree.io/f/mnpvgdjd",
                {
                    method: "POST",
                    body: new FormData(formulario),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (!respuesta.ok) {
                throw new Error("Error al enviar el formulario");
            }

            estado.textContent = "¡Mensaje enviado correctamente!";
            estado.style.color = "#56876D";

            formulario.reset();

        } catch (error) {

            estado.textContent =
                "No se pudo enviar el mensaje. Inténtalo de nuevo.";

            estado.style.color = "#7B3445";

        } finally {

            boton.disabled = false;
            boton.textContent = "Enviar mensaje →";

        }

    });

});
