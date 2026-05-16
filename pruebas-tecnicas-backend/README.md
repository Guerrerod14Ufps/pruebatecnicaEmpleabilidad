# Pruebas técnicas backend

Repositorio con dos ejercicios independientes en TypeScript/Node.js.

## Estructura

```
pruebas-tecnicas-backend/
├── 01-anagramas/           # Agrupador de anagramas
└── 02-cola-con-prioridad/  # Cola de clientes con prioridad
```

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm

## Cómo ejecutar

Cada ejercicio es un proyecto npm independiente. Desde la carpeta del ejercicio:

```bash
cd 01-anagramas
npm install
npm test
```

```bash
cd 02-cola-con-prioridad
npm install
npm test
```

### Compilar TypeScript (opcional)

```bash
npm run build
```

## Ejercicios

| Carpeta | Descripción |
|---------|-------------|
| `01-anagramas` | Agrupa palabras que son anagramas entre sí |
| `02-cola-con-prioridad` | Cola de atención con prioridades (1 = VIP, menor número = mayor prioridad) |

Consulta el `README.md` de cada carpeta para detalles de la solución y complejidad.
