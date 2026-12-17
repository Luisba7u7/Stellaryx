# STELLARYX

Plataforma web para explorar contenido sobre el espacio: imagen astronómica del día, misiones, próximos lanzamientos y una galería de imágenes de la NASA. Las personas pueden crear una cuenta, guardar favoritos y administrar su perfil.

## Funcionalidades

- **Inicio:** imagen astronómica del día y contenido destacado.
- **Misiones:** selección de misiones espaciales con información e imágenes.
- **Lanzamientos:** próximos lanzamientos, fecha, agencia, ubicación y estado.
- **Galería:** búsqueda de imágenes de la NASA.
- **Favoritos:** colección personal de imágenes, misiones y lanzamientos guardados.
- **Perfil:** consulta y edición de datos personales.
- **Registro e inicio de sesión:** autenticación de usuarios con Supabase.

Las rutas de la aplicación requieren iniciar sesión. El registro y el acceso están disponibles en /registrar y /iniciar-sesion.

## Tecnologías y servicios

- React 19 y JavaScript (JSX)
- Vite 7
- React Router para navegación
- Supabase Auth y PostgreSQL para cuentas, perfiles y favoritos
- Zod para validaciones
- lucide-react para los iconos
- CSS para estilos
- NASA APOD, NASA Image y Launch Library 2 para contenido espacial

Las APIs de contenido se consultan desde el navegador y no requieren una clave propia en esta versión. Su disponibilidad y los datos mostrados dependen de los servicios externos. Para la API de la NASA no requiere una clave pero puedes sacar una en su sitio oficial.

## Requisitos

- Node.js LTS (incluye npm)
- Un proyecto de Supabase
- Git, si vas a clonar el repositorio

## Instalación y ejecución local

1. Clona el repositorio y entra a su carpeta:

   ~~~bash
   git clone <URL_DEL_REPOSITORIO>
   cd stellaryx
   ~~~

2. Instala dependencias:

   ~~~bash
   npm install
   ~~~

3. Crea el archivo de variables locales a partir de la plantilla:

   **macOS/Linux**
   ~~~bash
   cp .env.local
   ~~~

   **Windows PowerShell**
   ~~~powershell
   Copy-Item .env.local
   ~~~

4. Configura Supabase siguiendo la sección siguiente.
5. Inicia el servidor de desarrollo:

   ~~~bash
   npm run dev
   ~~~

Abre la URL local que Vite muestra en la terminal (normalmente http://localhost:5173). Para detener el servidor, usa Ctrl+C.

## Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. En **Project Settings → API**, copia la URL del proyecto y su clave pública (publishable; en proyectos anteriores puede aparecer como anon).
3. Pega los valores en .env.local:

   ~~~env
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICA
   ~~~

   La app también acepta el nombre VITE_SUPABASE_ANON_KEY para proyectos que aún usan la clave anon.

4. Abre el **SQL Editor** de Supabase y ejecuta el contenido de [supabase/schema.sql](supabase/schema.sql). Esto crea las tablas profiles y favorites, el trigger para crear perfiles y las políticas RLS que restringen los datos a su propietario.
5. En **Authentication → URL Configuration**, registra la URL local y la URL pública de despliegue en **Site URL / Redirect URLs**, según corresponda.


## Compilar y desplegar

Para generar la versión de producción:

~~~bash
npm run build
~~~

Vite guarda los archivos estáticos en dist/. Puedes revisar esa compilación localmente con:

~~~bash
npm run preview
~~~

Para desplegar en un proveedor de sitios estáticos (por ejemplo, Vercel, Netlify o Cloudflare Pages):

1. Importa el repositorio.
2. Configura el comando de compilación como npm run build y el directorio de salida como dist.
3. Agrega las variables VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en la configuración del proveedor.
4. Despliega y agrega la URL final en Supabase **Authentication → URL Configuration**.
5. Configura el hosting para devolver index.html como fallback de las rutas de la SPA. Esto permite abrir o actualizar directamente páginas como /misiones o /perfil.

Cada vez que cambies variables VITE_*, vuelve a generar y desplegar la aplicación para que tomen efecto.

## Scripts disponibles

| Comando | Uso |
| --- | --- |
| npm run dev | Servidor de desarrollo Vite |
| npm run build | Compilación de producción en dist/ |
| npm run preview | Vista local de la compilación |

## Estructura del proyecto

~~~text
public/                    Recursos públicos e imágenes
src/
  features/                Páginas por módulo: inicio, misiones, etc.
  shared/
    Components/            Componentes reutilizables
    Hooks/                 Sesión, carga y elementos guardados
    Layouts/               Estructura y navegación de la app
    utils/
      api/                 Clientes para las APIs espaciales
      data.js              Operaciones de datos de la aplicación
      supabase.js          Cliente de Supabase
  styles/                  Estilos globales
supabase/
  schema.sql               Esquema inicial, trigger y políticas RLS
  
~~~

## Fuentes de contenido

- [NASA APOD](https://science.nasa.gov/): imagen astronómica del día.
- [NASA Image and Video Library](https://images.nasa.gov/): imágenes para galería y misiones.
- [Launch Library 2 de The Space Devs](https://thespacedevs.com/): próximos lanzamientos.

Las solicitudes de red se concentran en src/shared/utils/api/. La caché en memoria evita repetir algunas solicitudes mientras la aplicación está abierta.
