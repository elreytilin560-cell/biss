const socket =
io(
    "http://localhost:5000"
);

socket.on(
    "connect",
    ()=>{

        console.log(
            "🔥 Socket conectado"
        );

    }
);

socket.on(
    "reportCreated",
    (report)=>{

        mostrarReporteRealtime(
            report
        );

    }
);