function sapa() {
  let nama = document.getElementById("nama").value;
  let output = document.getElementById("output");

  if(nama === "") {
    alert("Isi nama dulu!");
  } else {
    output.innerHTML = "Halo, " + nama + " 😎";
  }
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}