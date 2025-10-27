//DOM
const btnBuscar = document.getElementById('btnBuscar');
const inputBuscar = document.getElementById('inputBuscar');
const contenedor = document.getElementById('contenedor');

//Eventos
btnBuscar.addEventListener('click', buscarImagenes);

//Buscar con enter
inputBuscar.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        buscarImagenes();
    }
});

//Funciones
async function buscarImagenes() {
    const termino = inputBuscar.value.trim();
    contenedor.innerHTML = ''; // Limpiar resultados anteriores

    if (termino === '') {
        contenedor.innerHTML = '<p class="text-center text-warning">Por favor,Por favor, ingresa un término de búsqueda.</p>';
        return;
    }

    try {
       const response = await fetch(`https://images-api.nasa.gov/search?q=${termino}`);
        const data = await response.json();
        const resultados = data.collection.items;

        if (!resultados || resultados.length === 0) {
            contenedor.innerHTML = '<p class="text-center text-danger">No se encontraron resultados para "${termino}"</p>';
            return;
        }

        // Mostrar resultados
        let html = '<div class="row row-cols-1 row-cols-md-3 g-4">';
        resultados.forEach(item => {
        const {title,description,data_created} = item.data [0];
        const imagen= item.links ? item.links[0].href : 'https://via.placeholder.com/150';

            html += `
            <div class="col">
                <div class="card h-100">
                    <img src="${imagen}" class="card-img-top" alt="${title}">
                    <div class="card-body">
                        <h5 class="card-title">${title}</h5>
                        <p class="card-text">${description ? description.slice(0, 150) + '...' : 'Sin descripción disponible.'}</p>
                        </div>
                    <div class="card-footer">
                        <small class="text-muted">$Fecha de creación: ${new Date(data_created).toLocaleDateString()}</small>
                    </div>
                </div>
            </div>`;
        });

        html += '</div>';
        contenedor.innerHTML = html;

    } catch (error) {
        console.error('Error al buscar el planeta:', error);
        contenedor.innerHTML = '<p class="text-center text-danger">Ocurrió un error al buscar las imágenes. Por favor, intenta nuevamente.</p>';
    }}

