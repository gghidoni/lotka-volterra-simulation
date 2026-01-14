console.log("hello");

let x = 10;
let y = 2;
let interval;

function lotkaVolterra() {
  if (interval) clearInterval(interval); // cancella eventuale intervallo precedente

  const run = () => {
    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let c = parseFloat(document.getElementById("c").value);
    let d = parseFloat(document.getElementById("d").value);

    x = parseFloat((x + a * x - b * x * y).toFixed(4));
    y = parseFloat((y + c * x * y - d * y).toFixed(4));

    console.log("conigli: " + x.toFixed(1), "lupi: " + y.toFixed(1));
  };

  const vel = parseFloat(document.getElementById("vel").value);
  interval = setInterval(run, vel);
}

document.getElementById("button").addEventListener("click", lotkaVolterra);

window.addEventListener("load", () => {
  document.getElementById("a").value = 0.1;
  document.getElementById("b").value = 0.01;
  document.getElementById("c").value = 0.01;
  document.getElementById("d").value = 0.3;
  document.getElementById("vel").value = 1000;
});

document.getElementById("vel").addEventListener("input", () => {
  if (interval) lotkaVolterra(); // ricrea l'intervallo con nuovo tempo
});
