let tiempo = 0;
let cronometro = setInterval(() => {
  tiempo++;
  document.getElementById("tiempo").innerText = tiempo;
}, 1000);

document.getElementById("btnEnviar").addEventListener("click", verificar);

function verificar() {
  let puntaje = 0;

  if (document.getElementById("q1").value.trim().toLowerCase() === "hanako") puntaje++;
  if (document.getElementById("q2").value.trim().toLowerCase() === "yashiro") puntaje++;

  let q3 = document.querySelector('input[name="q3"]:checked');
  if (q3 && q3.value === "rubio") puntaje++;

  let q4 = document.querySelector('input[name="q4"]:checked');
  if (q4 && q4.value === "tsukasa") puntaje++;

  if (document.getElementById("q5").value === "7") puntaje++;
  if (document.getElementById("q6").value === "zorro") puntaje++;
  if (document.getElementById("q7").value.trim().toLowerCase() === "mitsuba") puntaje++;
  if (document.getElementById("q8").value.trim().toLowerCase() === "escama de sirena") puntaje++;
  if (document.getElementById("q9").value.trim().toLowerCase() === "baño") puntaje++;
  if (document.getElementById("q10").value.trim().toLowerCase() === "rábano") puntaje++;

  document.getElementById("resultado").innerText = `Tu puntaje es: ${puntaje} / 10`;

  if (puntaje === 0) {
    // Mostrar modal UwU
    let modal = document.getElementById("modalGanaste");
    modal.style.display = "block";
  
    // Botón cerrar
    document.querySelector(".cerrar").onclick = function() {
      modal.style.display = "none";
    };
  
    // Cerrar al hacer clic fuera
    window.onclick = function(event) {
      if (event.target == modal) {
        modal.style.display = "none";
      }
    };
  }
}