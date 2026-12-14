function encender() {

    let color = document.getElementById("color").value;

    // Apagar todas las luces
    document.querySelector(".rojo").classList.remove("activa");
    document.querySelector(".amarillo").classList.remove("activa");
    document.querySelector(".verde").classList.remove("activa");

    if (color.toLowerCase() == "rojo") {

        document.querySelector(".rojo").classList.add("activa");

        document.getElementById("resultado").innerHTML = "No puedes pasar 🟥";

    }

    else if (color.toLowerCase() == "amarillo") {

        document.querySelector(".amarillo").classList.add("activa");

        document.getElementById("resultado").innerHTML = "Precaución 🟨";

    }

    else if (color.toLowerCase() == "verde") {

        document.querySelector(".verde").classList.add("activa");

        document.getElementById("resultado").innerHTML = "Adelante ✅";

    }

    else {

        document.getElementById("resultado").innerHTML = "Error: color no válido";

    }

}

//Hecho por Jesus Benitez y Javier de los Santos