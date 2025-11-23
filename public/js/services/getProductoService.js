import { productos } from "../data/info";
export function getProducto(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const encontrado = productos.find(p => p.id === id);
            if (encontrado)
                resolve(encontrado);
            else
                reject("No existe un producto con ese ID");
        }, 800);
    });
}
