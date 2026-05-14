import { ref, computed } from 'vue'

export const useProductos = () => {
    const productos = ref(JSON.parse(localStorage.getItem('productos')) || [])
    const filtroNombre = ref('')
    const filtroEstado = ref('todos')
    const ordenCampo = ref('nombre')
    const ordenDireccion = ref('asc')

    let contadorId = 1
    if (productos.value.length > 0) {
        contadorId = Math.max(...productos.value.map(p => p.id)) + 1
    }

    const guardar = () => {
        localStorage.setItem('productos', JSON.stringify(productos.value))
    }

    const frutas = [
        { nombre: 'Manzana', imagen: 'src/images/manzana.png' },
        { nombre: 'Plátano', imagen: 'src/images/platano.png' },
        { nombre: 'Naranja', imagen: 'src/images/naranja.png' },
        { nombre: 'Fresa', imagen: 'src/images/fresa.png' },
        { nombre: 'Limón', imagen: 'src/images/limon.png' },
        { nombre: 'Pera', imagen: 'src/images/pera.png' },
        { nombre: 'Piña', imagen: 'src/images/pina.png' }
    ]

    const cantidades = ref({})
    frutas.forEach(f => {
        cantidades.value[f.nombre] = 1
    })

    const agregarFruta = (fruta) => {
        const cant = cantidades.value[fruta.nombre] || 1

        const existente = productos.value.find(
            p => p.nombre.toLowerCase() === fruta.nombre.toLowerCase()
        )

        if (existente) {
            existente.cantidad += cant
        } else {
            productos.value.push({
                id: contadorId++,
                nombre: fruta.nombre,
                cantidad: cant,
                comprado: false
            })
        }

        cantidades.value[fruta.nombre] = 1
        guardar()
    }

    const quitarFruta = (fruta) => {
        const prod = productos.value.find(
            p => p.nombre.toLowerCase() === fruta.nombre.toLowerCase()
        )

        const cant = cantidades.value[fruta.nombre] || 1

        if (prod) {
            prod.cantidad -= cant
            if (prod.cantidad <= 0) {
                eliminarProducto(prod.id)
            } else {
                guardar()
            }
        }

        cantidades.value[fruta.nombre] = 1
    }

    const eliminarProducto = (id) => {
        productos.value = productos.value.filter(p => p.id !== id)
        guardar()
    }

    const toggleComprado = (id) => {
        const prod = productos.value.find(p => p.id === id)
        if (prod) {
            prod.comprado = !prod.comprado
            guardar()
        }
    }

    const productosFiltrados = computed(() => {
        return productos.value.filter(p =>
            (filtroEstado.value === 'todos' ||
                (filtroEstado.value === 'pendientes' && !p.comprado) ||
                (filtroEstado.value === 'comprados' && p.comprado)) &&
            p.nombre.toLowerCase().includes(filtroNombre.value.toLowerCase())
        )
    })

    const productosOrdenados = computed(() => {
        return [...productosFiltrados.value].sort((a, b) => {
            let dir = ordenDireccion.value === 'asc' ? 1 : -1
            let valA = a[ordenCampo.value]
            let valB = b[ordenCampo.value]

            if (typeof valA === 'string') {
                valA = valA.toLowerCase()
                valB = valB.toLowerCase()
            }

            if (valA < valB) return -1 * dir
            if (valA > valB) return 1 * dir
            return 0
        })
    })

    const productosComprados = computed(() =>
        productos.value.filter(p => p.comprado).length
    )

    const productosPendientes = computed(() =>
        productos.value.filter(p => !p.comprado).length
    )

    const ordenarPor = (campo) => {
        if (ordenCampo.value === campo) {
            ordenDireccion.value = ordenDireccion.value === 'asc' ? 'desc' : 'asc'
        } else {
            ordenCampo.value = campo
            ordenDireccion.value = 'asc'
        }
    }

    return {
        productos,
        frutas,
        cantidades,
        agregarFruta,
        quitarFruta,
        eliminarProducto,
        toggleComprado,
        filtroNombre,
        filtroEstado,
        productosFiltrados,
        productosOrdenados,
        productosComprados,
        productosPendientes,
        ordenarPor
    }
}