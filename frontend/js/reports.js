async function crearReporte(){

    const title =
    document.getElementById(
        "reportTitle"
    ).value;

    const description =
    document.getElementById(
        "reportDescription"
    ).value;

    const danger_level =
    document.getElementById(
        "reportDanger"
    ).value;

    const image =
    document.getElementById(
        "reportImage"
    ).files[0];

    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            const latitude =
            position.coords.latitude;

            const longitude =
            position.coords.longitude;

            const formData =
            new FormData();

            formData.append(
                "title",
                title
            );

            formData.append(
                "description",
                description
            );

            formData.append(
                "danger_level",
                danger_level
            );

            formData.append(
                "latitude",
                latitude
            );

            formData.append(
                "longitude",
                longitude
            );

            if(image){

                formData.append(
                    "image",
                    image
                );

            }

            try{

                const response =
                await fetch(
                    "http://localhost:5000/api/reports",
                    {
                        method:"POST",
                        body:formData
                    }
                );

                const data =
                await response.json();

                alert(
                    "✅ Reporte creado"
                );

                console.log(data);

            }catch(error){

                console.log(error);

            }

        }

    );

}