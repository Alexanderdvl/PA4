
/*
    Proyecto: Avengers Doomsday
    Plugin: jQuery Validation
    Función: Validar el formulario de registro de fans.
*/

// Regla personalizada para validar teléfonos.
$.validator.addMethod("telefonoPeru", function (value, element) {

    return this.optional(element) || /^[0-9+() -]{7,20}$/.test(value);

}, "Ingresa un teléfono válido.");


$(document).ready(function () {

    // Comprobamos que exista el formulario.
    if ($("#formularioFans").length > 0) {

        $("#formularioFans").validate({

            // Configuración de los campos.
            rules: {

                nombre: {
                    required: true,
                    minlength: 2,
                    maxlength: 60
                },

                correo: {
                    required: true,
                    email: true
                },

                telefono: {
                    telefonoPeru: true
                },

                "fecha-visita": {
                    required: true
                },

                acompanantes: {
                    min: 0,
                    max: 5
                },

                actividad: {
                    required: true
                },

                equipo: {
                    required: true
                },

                comentarios: {
                    maxlength: 300
                }

            },

            // Mensajes personalizados en español.
            messages: {

                nombre: {
                    required: "Escribe tu nombre.",
                    minlength: "El nombre debe tener al menos 2 caracteres.",
                    maxlength: "El nombre no puede superar los 60 caracteres."
                },

                correo: {
                    required: "Escribe tu correo electrónico.",
                    email: "Introduce un correo electrónico válido."
                },

                "fecha-visita": {
                    required: "Selecciona una fecha de visita."
                },

                acompanantes: {
                    min: "El mínimo es 0 acompañantes.",
                    max: "El máximo es 5 acompañantes."
                },

                actividad: {
                    required: "Selecciona una actividad."
                },

                equipo: {
                    required: "Selecciona tu equipo favorito."
                },

                comentarios: {
                    maxlength: "No puedes superar los 300 caracteres."
                }

            },

            // Presentación de los errores.
            errorElement: "small",
            errorClass: "text-danger d-block mt-1",

            // Resaltar los campos incorrectos.
            highlight: function (element) {
                $(element).addClass("is-invalid");
            },

            // Quitar el resaltado cuando el campo sea válido.
            unhighlight: function (element) {
                $(element).removeClass("is-invalid");
            },

            // Ubicar el mensaje del grupo de radios.
            errorPlacement: function (error, element) {

                if (element.attr("name") === "equipo") {
                    error.appendTo(element.closest(".grupo-opciones"));
                } else {
                    error.insertAfter(element);
                }

            },

            // Validación completada.
            submitHandler: function (form) {

                form.submit();

            }

        });

    }

});
