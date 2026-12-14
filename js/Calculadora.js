//Actividad*13 resuelva: Calculadora

//PASO 1: Variables

let Contador = 0;
let detalleVisible = false;

//Constanes(no se modifican)
const pi =3.14;


//Obteniendo el texto que el usuario ha introducido en los campos del formulario

let texto1 = document.getElementById("note1").value;
let texto2 = document.getElementById("note2").value;
let texto3 = document.getElementById("note3").value;

function CalcularMedia(){

//que no tengamos datos en blanco

if (texto1 ===""|| texto2 ===""|| texto3 ==="") {
    document.getElementById("resultado").textContent ="ERROR: INTRODUCE 3 NOTAS";
} else {
    let nota1 =Number(texto1);
    let nota2 =Number(texto2);
    let nota3 =Number(texto3);

    if (nota1 < 0 || nota1 > 10 ||nota2 < 0 || nota2 > 10||nota3 < 0 || nota3 > 10) {
           document.getElementById("resultado").textContent ="ERROR: Las notas deben de estar entre 0 y 10";
    } else {
        let media = (nota1+nota2+nota3)/3;

     //QUE NOS DIGA LA CALIFICACION
     let mensaje ="";
     if (media < 5){
        mensaje="Suspenso";
     }
     else if (media < 7) {
        mensje="apronado";
     }
     else if (media < 9) {
        mensaje="notable";
     }
     else if (media > 9) {
        mensaje="Sobresaliente";
     }
    }
}
}

document.getElementById("resultado").textContent="La media es"+media+mensaje;


