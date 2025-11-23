import { getProducto } from "./services/getProductoService";
const salida = document.getElementById("salida");
const btnId = document.getElementById("btn-id");
btnId.addEventListener("click", () => {
    const id = Number(prompt("ID del producto?"));
    getProducto(id)
        .then(p => salida.textContent = JSON.stringify(p, null, 2))
        .catch(err => salida.textContent = err);
});
