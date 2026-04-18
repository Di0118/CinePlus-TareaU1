$(document).ready(function () {
  //MOstrar el spinner apenas carga la página
  $("#loading-spinner").show();
  $("#lista-peliculas").hide();

  //Simulación de carga con retraso de 5 s
  setTimeout(function(){
    $.ajax({
      url: "data/peliculas.json",
      method: "GET",
      dataType: "json",
      success: function (peliculas) {
        let html = "";
        let fechaHoy = new Date(); //Se obtiene la fecha de hoy para comparar

        peliculas.forEach(function (peli) {
          //Lógica para e Badge de Estreno
          let fechaEstreno = new Date(peli.estreno);
          let esEstreno = fechaEstreno > fechaHoy;
          let badgeEstreno = esEstreno
            ? `<span class="badge bg-success">Estreno: $${peli.precios.estreno}</span>` 
            : `<span class="badge bg-secondary">Regular: $${peli.precios.normal}</span>`;
          
          //Lógica para imagenes(detecta si es archivo o local)
          let rutaImagen = peli.imagen.startsWith('http') ? peli.imagen : `img/${peli.imagen}`;
          
          //Tarjeta
          html += `
                       <div class="col-md-4 mb-4">
                            <div class="card h-100 shadow">
                                <img src="${rutaImagen}" class="card-img-top" alt="${peli.titulo}" style="height: 400px; object-fit: cover;">
                                <div class="card-body">
                                    <h5 class="card-title">${peli.titulo}</h5>
                                    <div class="mb-2">${badgeEstreno}</div>
                                    <p class="card-text"><strong>Géneros:</strong> ${peli.generos.join(', ')}</p>
                                    <p class="card-text text-truncate">${peli.sinopsis}</p>
                                    
                                    <a href="pages/detalle.html?id=${peli.id}" class="btn btn-dark btn-sm w-100 mb-2">Ver más detalles</a>
                                    
                                    <button class="btn btn-outline-danger btn-sm w-100 btn-ver-trailer" 
                                            data-trailer="${peli.trailer}" 
                                            data-titulo="${peli.titulo}"
                                            data-bs-toggle="modal" 
                                            data-bs-target="#trailerModal">
                                      🎬 Ver Tráiler
                                    </button>
                                </div>
                            </div>
                        </div>`;
                });
                
                //Ocultar spinner y mostrar pelicula
                $("#loading-spinner").hide();
                $("#lista-peliculas").html(html).fadeIn(1000); // Aparece suavemente
            },
            error: function (error) {
                $("#loading-spinner").hide();
                $("#lista-peliculas").show().html('<p class="text-center text-danger">Error al cargar datos.</p>');
            }
        });
    }, 5000); // 5000 milisegundos = 5 segundos

// --- LOGICA DEL MODAL (Fuera del AJAX para que funcione siempre) ---

    $(document).on("click", ".btn-ver-trailer", function () {
        let urlTrailer = $(this).data("trailer");
        let titulo = $(this).data("titulo");

        // Convertir link normal de YouTube a link de "embed" para que funcione en el iframe
        let embedUrl = urlTrailer.replace("watch?v=", "embed/");
        
        $("#modalTitulo").text("Tráiler: " + titulo);
        $("#videoTrailer").attr("src", embedUrl + "?autoplay=1");
    });

    // Limpiar el video cuando se cierre el modal (Tarea 8)
    $("#trailerModal").on("hidden.bs.modal", function () {
        $("#videoTrailer").attr("src", "");
    });

    //Alerta de Bienvenida
    function mostrarBienvenida(){
        let yaVisito = localStorage.getItem("usuario_antiguo");

        if (!yaVisito) {
            //se muestra alerta
            alert("¡Bienvenido a CinePlus! Disfruta de nuestra cartelera de películas.");
            //se guarda la marca para la proxima vez
            localStorage.setItem("usuario_antiguo","true");
        
        }
    }
    //se ejecuta
    mostrarBienvenida();

});
    
     
  