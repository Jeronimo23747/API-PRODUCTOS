const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const productos = [
  { id: 1, nombre: "Laptop HP", precio: 3500000, stock: 10, categoria: "Tecnología" },
  { id: 2, nombre: "Mouse Logitech", precio: 85000, stock: 50, categoria: "Accesorios" },
  { id: 3, nombre: "Teclado Mecánico", precio: 250000, stock: 25, categoria: "Accesorios" }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.get('/', (req, res) => {
  res.send('Backend funcionando.');
});

// CORREGIDO: listen con 'l' minúscula para que no se apague
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});