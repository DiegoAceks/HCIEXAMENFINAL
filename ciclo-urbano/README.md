# Ciclo Urbano — Plataforma Municipal-Vecinal de Recuperación de Residuos

Prototipo web interactivo desarrollado con **HTML5, CSS3 y JavaScript puro (Vanilla JS)**, listo para publicarse directamente en **GitHub Pages**.

## Estructura del repositorio

```text
ciclo-urbano/
├── index.html        # Estructura semántica de las 3 pantallas y Centro de Privacidad
├── css/
│   └── styles.css    # Estilos responsivos con paleta accesible 60-30-10
├── js/
│   └── app.js        # Interactividad de flujos, controles de IA y estado operativo
└── README.md         # Documentación del proyecto
```

## Paleta de color accesible (Regla 60-30-10)

* **60% Dominante:** Gris claro (`#F1F5F9` / `#FFFFFF`) para lectura limpia en interiores y exteriores.
* **30% Secundario:** Azul institucional (`#1E3A8A`) para cabeceras, navegación y respaldo municipal.
* **10% Acento:** Verde esmeralda (`#047857`, contraste **5.48:1** sobre texto blanco, cumple WCAG AA) reservado exclusivamente para los botones de acción principal.

## Segmentos y funcionalidades implementadas

1. **Pantalla 1 — Personas en sus hogares (Móvil):**
   * Tarjeta con recordatorio, ubicación exacta y botón **Resumen en palabras simples** (lenguaje no técnico).
   * Clasificador **IA: ¿Esto se recicla?** con explicación *"¿Por qué?"* y corrección manual.
   * Confirmación inmediata de pedido y barra de progreso interactiva de 3 pasos.
2. **Pantalla 2 — Operadores en calle (Móvil, Modo de una mano):**
   * Zona superior solo informativa (parada actual, carga y siguiente parada).
   * Zona inferior ergonómica al alcance del pulgar con botones grandes y pocos.
   * Alerta de asignación automática por IA con opción de **Aceptar desvío** o **Mantener ruta**.
3. **Pantalla 3 — Supervisores de centro de acopio (Escritorio / Tablet):**
   * Conteo de stock en tiempo real con predicción de saturación por IA y bloqueo/habilitación del centro.
   * Estado filtrable de puntos vecinales.
   * Historial de reclamos y emisión de nuevos reportes operativos.

## Cómo ejecutarlo

1. Clona o descarga este repositorio.
2. Abre `index.html` en cualquier navegador moderno (no requiere dependencias ni compilación).
3. Para desplegarlo en **GitHub Pages**, sube los archivos a tu repositorio y activa *Settings → Pages → Branch: main / root*.
