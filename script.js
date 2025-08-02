let carrito = [];
let contador = 0;

function agregarCarrito(producto) {
  carrito.push(producto);
  contador++;
  document.getElementById("carrito-contador").textContent = contador;
  alert(`${producto} añadido al carrito.`);
}

// Chat de ayuda en línea
document.addEventListener("DOMContentLoaded", () => {
  const botonChat = document.getElementById("abrir-chat");
  const ventanaChat = document.getElementById("ventana-chat");

  botonChat.addEventListener("click", () => {
    ventanaChat.style.display =
      ventanaChat.style.display === "block" ? "none" : "block";
  });
});
