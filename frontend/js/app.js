let map;

let reports = [];

function iniciarMapa(){

    map =
    L.map("map").setView(
        [-33.4489,-70.6693],
        12
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
            "© OpenStreetMap"
        }
    ).addTo(map);

    cargarReportes();

    obtenerUbicacionUsuario();

}

async function cargarReportes(){

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/reports"
        );

        reports =
        await response.json();

        reports.forEach(report=>{

            const marker =
            L.marker([
                report.latitude,
                report.longitude
            ]).addTo(map);

            marker.bindPopup(
                `
                <div>

                <h3>
                ${report.title}
                </h3>

                <p>
                ${report.description}
                </p>

                <strong>
                Nivel:
                ${report.danger_level}
                </strong>

                ${
                    report.image
                    ?
                    `
                    <br><br>

                    <img
                    src="
                    http://localhost:5000/uploads/${report.image}
                    "
                    width="200"
                    >
                    `
                    :
                    ""
                }

                </div>
                `
            );

        });

    }catch(error){

        console.error(error);

    }

}

function obtenerUbicacionUsuario(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            (position)=>{

                const lat =
                position.coords.latitude;

                const lng =
                position.coords.longitude;

                const userMarker =
                L.marker([lat,lng])
                .addTo(map);

                userMarker.bindPopup(
                    "📍 Tu ubicación"
                );

                map.setView(
                    [lat,lng],
                    14
                );

            }
        );

    }

}

window.onload =
iniciarMapa;