# MusicLibrary - Frontend Dashboard

Sistema de gestión de biblioteca musical con integración de IA, construido con Next.js 16 y estilo Frutiger Aero.

## 🚀 Características

- **Dashboard completo** con estadísticas y gráficas
- **Gestión de canciones** (CRUD completo)
- **Gestión de playlists** con funciones de IA
- **Vista de artistas** con detalles
- **Descubrimiento con IA**: búsqueda semántica, generación de playlists, generador de nombres
- **Diseño Frutiger Aero** con glassmorphism y efectos visuales nostálgicos

## 🛠️ Tecnologías

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui (componentes UI)
- Axios (cliente HTTP)
- Lucide React (iconos)
- Radix UI (primitivos accesibles)

## 📦 Instalación

```bash
npm install
```

## 🔧 Configuración

Crea un archivo `.env.local` en la raíz del proyecto basándote en `env.example`:

```bash
cp env.example .env.local
```

O crea manualmente `.env.local` con:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

## 🏃 Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
musiclibrary-client/
├── app/                    # Páginas de Next.js (App Router)
│   ├── songs/              # Gestión de canciones
│   │   ├── new/            # Nueva canción
│   │   └── [id]/           # Detalle y edición
│   ├── playlists/          # Gestión de playlists
│   │   ├── new/            # Nueva playlist
│   │   └── [id]/           # Detalle y edición
│   ├── artists/            # Vista de artistas
│   │   └── [name]/         # Detalle de artista
│   ├── discover/           # Features de IA
│   └── page.tsx            # Dashboard
├── components/             # Componentes React
│   ├── ui/                 # Componentes shadcn/ui
│   ├── layout/             # Layout components (Sidebar, Header)
│   ├── songs/              # Componentes de canciones
│   ├── playlists/          # Componentes de playlists
│   ├── dashboard/          # Componentes del dashboard
│   └── shared/             # Componentes compartidos
└── lib/                    # Utilidades y API client
    ├── api.ts              # Cliente API (Axios)
    ├── types.ts            # TypeScript interfaces
    └── utils.ts            # Funciones utilitarias
```

## 🎨 Estilo Frutiger Aero

El proyecto utiliza un estilo visual inspirado en la estética de Windows Vista/7 y macOS Aqua:

- **Colores**: 
  - Azules: #4A90E2, #5FB3EC (aero-blue)
  - Verdes: #6BC6B8, #7DD3C0 (aero-green)
- **Efectos**: Glassmorphism con `backdrop-blur`, transparencias (`bg-white/70`), bordes redondeados generosos (`rounded-3xl`)
- **Animaciones**: Transiciones suaves (`transition-all duration-300`), efectos hover con brillo y sombras
- **Tipografía**: Inter (Google Fonts) - fuente sans-serif limpia y moderna
- **Fondos**: Imágenes de naturaleza con efectos de blur y gradientes

## 📝 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 🗺️ Rutas Disponibles

- `/` - Dashboard con estadísticas y gráficas
- `/songs` - Lista de canciones con filtros y búsqueda
- `/songs/new` - Crear nueva canción
- `/songs/[id]` - Detalle de canción
- `/songs/[id]/edit` - Editar canción
- `/playlists` - Lista de playlists
- `/playlists/new` - Crear nueva playlist
- `/playlists/[id]` - Detalle de playlist con funciones de IA
- `/playlists/[id]/edit` - Editar playlist
- `/artists` - Lista de artistas
- `/artists/[name]` - Detalle de artista
- `/discover` - Features de IA (búsqueda semántica, generación de playlists, etc.)

## 🔌 API Endpoints

El frontend se comunica con el backend en `http://localhost:3001/api/v1`. Asegúrate de que el backend esté corriendo antes de iniciar el frontend.

### Endpoints principales:
- `GET /stats` - Estadísticas del dashboard
- `GET /songs` - Lista de canciones
- `GET /playlists` - Lista de playlists
- `GET /artists` - Lista de artistas
- `POST /ai/semantic-search` - Búsqueda semántica
- `POST /ai/recommend-songs` - Recomendaciones de canciones
- Y más...

