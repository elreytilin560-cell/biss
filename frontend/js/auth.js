async function registerUser(){

    const name =
        document.getElementById(
            "registerName"
        )?.value;

    const email =
        document.getElementById(
            "registerEmail"
        )?.value;

    const password =
        document.getElementById(
            "registerPassword"
        )?.value;

    try{

        const response =
            await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

        const data =
            await response.json();

        if(data.token){

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    data.user
                )
            );

            alert(
                "✅ Cuenta creada"
            );

            location.reload();

        }else{

            alert(
                data.message
            );

        }

    }catch(error){

        console.error(error);

    }

}

async function loginReal(){

    const email =
        document.getElementById(
            "loginEmail"
        )?.value;

    const password =
        document.getElementById(
            "loginPassword"
        )?.value;

    try{

        const response =
            await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({
                        email,
                        password
                    })
                }
            );

        const data =
            await response.json();

        if(data.token){

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    data.user
                )
            );

            alert(
                "✅ Login correcto"
            );

            location.reload();

        }else{

            alert(
                data.message
            );

        }

    }catch(error){

        console.error(error);

    }

}

function logout(){

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    location.reload();

}

function checkLogin(){

    const user =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        );

    const loginArea =
        document.getElementById(
            "loginArea"
        );

    if(user && loginArea){

        loginArea.innerHTML = `
            <span>
                👋 ${user.name}
            </span>

            <button onclick="logout()">
                Salir
            </button>
        `;

    }

}

checkLogin();