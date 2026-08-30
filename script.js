// geolocalizacion
const msjGeo = document.getElementById('msj-geo');

function iniciarGeo() {
    if (navigator.geolocation) {
        let config = {
            enableHighAccuracy: true,
            timeout: 10000, 
            maximumAge: 6000 
        };
        navigator.geolocation.getCurrentPosition(mostrarUbicacion, errorGeo, config);
    } else {
        msjGeo.innerHTML = "Tu navegador no soporta geolocalización";
    }
}

function mostrarUbicacion(pos) {
    let lat = pos.coords.latitude;
    let lon = pos.coords.longitude;
    msjGeo.innerHTML = `<strong>Latitud:</strong> ${lat} <br> <strong>Longitud:</strong> ${lon}`;
}

function errorGeo(err) {   
    switch(err.code) {
        case err.PERMISSION_DENIED:
            msjGeo.innerText = "Permiso denegado.";
            break;
        case err.POSITION_UNAVAILABLE:
            msjGeo.innerText = "Ubicación no disponible.";
            break;
        case err.TIMEOUT:
            msjGeo.innerText = "Tiempo de espera agotado.";
            break;
        default:
            msjGeo.innerText = "Error desconocido.";
            break;
    }
}

window.onload = iniciarGeo;


// --------------------------------------------------------------------------
// subir imagen

const input = document.getElementById('archivos');
const msjError = document.getElementById('msj-error');
const foto = document.getElementById('preview'); 
const btnEliminar = document.getElementById('btn-eliminar'); 
const dropZone = document.getElementById('zona-drop'); 

// que el navegador no abra la foto en otra pestaña 
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('activa');
});

dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.classList.remove('activa');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('activa');
    
    // obtengoel archivo arrastrado
    let file = e.dataTransfer.files[0];
    procesar(file);
});

input.addEventListener('change', (e) => {
    procesar(e.target.files[0]);
});

function procesar(archivo) {
    if (!archivo) return;

    if (!archivo.type.startsWith('image/')) {
        msjError.innerText = "Error: Solo podés subir archivos de imagen.";
        foto.style.display = 'none'; 
        btnEliminar.style.display = 'none'; 
        dropZone.style.display = 'block'; 
        return;
    }

    msjError.innerText = "";

    let reader = new FileReader();

    reader.onloadend = () => {
        foto.src = reader.result;
        foto.style.display = 'block'; 
        btnEliminar.style.display = 'block'; 
        dropZone.style.display = 'none'; 
    };

    reader.readAsDataURL(archivo);
}

btnEliminar.addEventListener('click', () => {
    foto.src = ""; 
    foto.style.display = 'none'; 
    btnEliminar.style.display = 'none'; 
    input.value = ""; 
    dropZone.style.display = 'block'; 
});