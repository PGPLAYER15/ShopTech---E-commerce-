# ShopTech - E-commerce con React Avanzado

E-commerce moderno usando React Router, Context API, useReducer y Custom Hooks.

## 🚀 Features

- 🛒 Carrito de compras con persistencia en localStorage
- 🔍 Búsqueda con debounce (300ms)
- 🔗 URL sincronizada con filtros (useSearchParams)
- 📱 Diseño responsive
- ⚡ Optimizado con React.memo y useMemo
- ✨ Animaciones CSS modernas

## 🛠️ Tech Stack

- React 18
- React Router v6
- Context API + useReducer
- Custom Hooks
- LocalStorage API
- CSS con Variables y Animaciones

## 📦 Instalación

```bash
# Clonar repositorio
git clone <url-del-repo>

# Entrar al directorio
cd Frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── cart/
│   │   ├── CartItem.jsx      # Item individual del carrito
│   │   └── CartItem.css
│   ├── common/
│   │   ├── Layout.jsx        # Wrapper con Navbar y Footer
│   │   ├── Navbar.jsx        # Navegación principal
│   │   └── Footer.jsx
│   └── products/
│       ├── ProductCard.jsx   # Tarjeta de producto
│       ├── ProductList.jsx   # Grid de productos
│       └── ProductFilters.jsx # Filtros de búsqueda
├── context/
│   └── CartContext.jsx       # Estado global del carrito
├── hooks/
│   ├── useDebounce.js        # Debounce para búsqueda
│   ├── useLocalStorage.js    # Persistencia en localStorage
│   └── useToggle.js          # Toggle para tema
├── pages/
│   ├── Home.jsx              # Página de inicio
│   ├── Products.jsx          # Catálogo con filtros
│   ├── ProductDetail.jsx     # Detalle de producto
│   ├── Cart.jsx              # Carrito de compras
│   └── NotFound.jsx          # Página 404
├── reducers/
│   └── cartReducer.js        # Acciones del carrito
└── data/
    └── products.js           # Datos de productos
```

## 🎯 Conceptos Aplicados

### React Router v6
- Navegación entre páginas con `<Link>` y `<NavLink>`
- Rutas anidadas con `<Outlet>`
- Rutas dinámicas con `useParams` (`/products/:id`)
- Query strings con `useSearchParams` (`?search=laptop&category=electronics`)

### Context API + useReducer
- Estado global del carrito accesible en toda la app
- 4 acciones: `ADD_TO_CART`, `REMOVE_FROM_CART`, `UPDATE_QUANTITY`, `CLEAR_CART`
- Reducer inmutable que retorna nuevo estado
- Hook personalizado `useCart()` para acceder al contexto

### Custom Hooks
| Hook | Descripción |
|------|-------------|
| `useLocalStorage` | Sincroniza estado con localStorage |
| `useDebounce` | Retrasa actualizaciones (optimiza búsquedas) |
| `useToggle` | Alterna valores booleanos |

### Performance
- `React.memo` en ProductCard para evitar re-renders
- `useMemo` para calcular total del carrito
- `useCallback` para memorizar handlers
- Debounce en búsqueda para reducir operaciones

## 🔄 Flujo del Carrito

```
Usuario click "Add to Cart"
        ↓
handleAddToCart()
        ↓
dispatch({ type: ADD_TO_CART, payload: product })
        ↓
cartReducer procesa la acción
        ↓
Nuevo estado del carrito
        ↓
useEffect guarda en localStorage
        ↓
UI se actualiza (badge en navbar, cart page)
```

## 🎨 Características de UI

- **Tema**: Azul cielo (#38bdf8)
- **Navbar**: Sticky con backdrop blur
- **Cards**: Hover effects con glow y elevación
- **Animaciones**: fadeIn, slideIn, bounce
- **Responsive**: Grid auto-fit para productos

## 📱 Breakpoints Responsive

| Breakpoint | Comportamiento |
|------------|----------------|
| `> 992px` | Grid de 3-4 columnas |
| `768px - 992px` | Grid de 2 columnas |
| `< 768px` | Grid de 1 columna, menú adaptado |

## 🧪 Probar la App

1. Navega a `/products`
2. Usa el buscador - observa el debounce
3. Filtra por categoría - observa la URL
4. Agrega productos al carrito
5. Ve a `/cart` y modifica cantidades
6. Recarga la página - el carrito persiste

## 🎓 Aprendizajes

- ✅ Integración de múltiples conceptos React avanzados
- ✅ Gestión de estado complejo con useReducer
- ✅ Persistencia de datos con localStorage
- ✅ Optimización de performance
- ✅ Reutilización de lógica con custom hooks
- ✅ Sincronización de estado con URL
- ✅ Diseño responsive moderno

## 📸 Screenshots

> Próximamente...

---

**Desarrollado con ❤️ usando React**
