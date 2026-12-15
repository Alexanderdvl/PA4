
/*
    Proyecto: Avengers Doomsday
    Plugin: DataTables
    Función: Agregar búsqueda, ordenamiento y paginación
    a la tabla comparativa de equipos.
*/

$(document).ready(function () {

    // Verificamos que la tabla exista antes de activar el plugin.
    if ($('#tablaEquipos').length > 0) {

        $('#tablaEquipos').DataTable({

            // Cantidad de registros visibles inicialmente.
            pageLength: 4,

            // Opciones de cantidad de registros.
            lengthMenu: [4, 10, 25],

            // Ordenar inicialmente por el nombre del equipo.
            order: [[0, 'asc']],

            // Textos en español.
            language: {
                search: "Buscar:",
                lengthMenu: "Mostrar _MENU_ equipos",
                info: "Mostrando _START_ a _END_ de _TOTAL_ equipos",
                infoEmpty: "No hay equipos disponibles",
                infoFiltered: "(filtrado de _MAX_ equipos)",
                zeroRecords: "No se encontraron resultados",
                emptyTable: "No hay información disponible",
                paginate: {
                    first: "Primero",
                    last: "Último",
                    next: "Siguiente",
                    previous: "Anterior"
                }
            }

        });

    }

});
