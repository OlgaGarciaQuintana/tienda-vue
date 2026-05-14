<script setup>
import { useProductos } from './composables/productos'

const {
  productos,
  productosOrdenados,
  productosComprados,
  productosPendientes,
  frutas,
  cantidades,
  agregarFruta,
  quitarFruta,
  toggleComprado,
  eliminarProducto,
  filtroNombre,
  filtroEstado,
  ordenarPor
} = useProductos()
</script>

<template>
  <h1>Lista de Compras</h1>

  <div class="frutas">
    <div v-for="fruta in frutas" :key="fruta.nombre" class="fruta-card">
      <img :src="fruta.imagen" />
      <p>{{ fruta.nombre }}</p>
      <input type="number" min="1" v-model.number="cantidades[fruta.nombre]" />
      <div class="acciones">
        <button @click="agregarFruta(fruta)">+</button>
        <button @click="quitarFruta(fruta)">-</button>
      </div>
    </div>
  </div>

  <div class="filtros">
    <label>Estado:</label>
    <select v-model="filtroEstado">
      <option value="todos">Todos</option>
      <option value="pendientes">Pendientes</option>
      <option value="comprados">Comprados</option>
    </select>
    <input v-model="filtroNombre" placeholder="Buscar..." />
  </div>

  <p>
    Total: {{ productos.length }} |
    Pendientes: {{ productosPendientes }} |
    Comprados: {{ productosComprados }}
  </p>

  <table>
    <thead>
      <tr>
        <th @click="ordenarPor('nombre')">Producto</th>
        <th @click="ordenarPor('cantidad')">Cantidad</th>
        <th>Estado</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="productosOrdenados.length === 0">
        <td colspan="4">No hay productos 😢</td>
      </tr>
      <tr v-for="item in productosOrdenados" :key="item.id" :class="{ comprado: item.comprado }">
        <td>{{ item.nombre }}</td>
        <td>{{ item.cantidad }}</td>
        <td>{{ item.comprado ? 'Comprado' : 'Pendiente' }}</td>
        <td class="acciones">
          <button @click="toggleComprado(item.id)">
            {{ item.comprado ? 'Desmarcar' : 'Marcar' }}
          </button>
          <button @click="eliminarProducto(item.id)">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>