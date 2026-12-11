# La Aurisea

> **El regreso del héroe.** Una aventura de supervivencia inspirada
> libremente en la *Odisea* de Homero.

**Ligero Productions** · Proyecto universitario · Desarrollo en Phaser 4.2.1
y JavaScript

[![Jugar a La
Aurisea](https://img.shields.io/badge/Jugar-La%20Aurisea-17324D)](https://theligero.github.io/la-aurisea/)
[![Repositorio](https://img.shields.io/badge/GitHub-Repositorio-181717?logo=github)](https://github.com/theligero/la-aurisea)

------------------------------------------------------------------------

## Sobre el proyecto

**La Aurisea** es un proyecto universitario de desarrollo de videojuegos
que adapta libremente episodios de la *Odisea*. El jugador encarna a
Odiseo durante su regreso a Ítaca y debe sobrevivir a los peligros que
encuentra a lo largo del viaje.

El juego se plantea como una experiencia **2D de Horde / Arena Survival
para un jugador**. La propuesta de diseño contempla arenas cerradas,
cámara cenital fija, enemigos que aparecen desde distintos puntos del
escenario y un arsenal compuesto por espada, lanza y arco. El medidor de
aura forma parte del sistema de progresión y representa el avance del
héroe hacia su hogar.

El diseño completo, sus mecánicas y la propuesta de los seis escenarios
se encuentran en el [Documento de Diseño (GDD)](GDD.md).

> **Estado del proyecto — Hito 3:** campaña jugable de seis encuentros, con movimiento en cuatro direcciones, tres armas, animaciones de espada y enemigos, menú, pausa y pantallas de resultado. Los fondos y sprites son provisionales y el audio queda pendiente.

## Capturas

![Arena de Troya](assets/screenshots/hito3-gameplay.png)

## Jugar

La dirección prevista para la versión web publicada en GitHub Pages es:

**[Jugar a La Aurisea](https://theligero.github.io/la-aurisea/)**

No requiere instalación: se ejecuta desde un navegador compatible una vez
publicada la versión actualizada. Para probarlo en local es necesario abrir el
proyecto desde un servidor HTTP (por ejemplo, `npx http-server`) debido
a los módulos JavaScript.

### Controles del prototipo

- **WASD o flechas:** moverse en cuatro direcciones.
- **Espacio:** atacar en la última dirección de movimiento.
- **1 / 2 / 3:** espada, lanza y arco, respectivamente.
- **ESC:** pausar y continuar. En pausa, **M** vuelve al menú.
- **ENTER:** empezar, avanzar o reintentar.

**Objetivo de Troya:** sobrevivir 40 segundos y terminar con un mínimo de
40 puntos de aura. Derrotar enemigos da 10 puntos de aura; recibir daño
reduce la vida y el aura. El aura y la vida se reinician al comenzar cada encuentro.

| Encuentro | Objetivo |
| --- | --- |
| Troya | 40 s y 40 de aura |
| Polifemo | Derrotar al jefe y sus refuerzos |
| Sirenas | 40 s y 40 de aura |
| Circe | Derrotar a la jefa y sus refuerzos |
| Escila y Caribdis | 45 s y 50 de aura; esquivar zonas de daño |
| Ítaca | Eliminar 16 enemigos solo con arco |

## Información del proyecto

| Campo | Información |
| --- | --- |
| Título | La Aurisea |
| Estudio | Ligero Productions |
| Autor | Ignacio Ligero Martín |
| Tipo de proyecto | Trabajo universitario |
| Género | 2D Horde / Arena Survival |
| Modo | Un jugador |
| Plataforma prevista | PC / navegador |
| Tecnología | Phaser 4.2.1, JavaScript, HTML y CSS |
| Repositorio | [github.com/theligero/la-aurisea](https://github.com/theligero/la-aurisea) |
| Versión web | [theligero.github.io/la-aurisea](https://theligero.github.io/la-aurisea/) |

## Estructura del repositorio

``` text
la-aurisea/
├── assets/
│   ├── sprites/
│   └── screenshots/       # Capturas para la documentación
├── css/
│   └── game.css
├── docs/
│   └── ...                # Documentación y entregas anteriores
├── lib/
│   └── phaser4.2.1.js
├── src/
│   ├── boot.js
│   ├── end.js
│   ├── enemy.js
│   ├── game.js
│   ├── level.js
│   ├── player.js
│   ├── menu.js
│   └── stages.js
├── index.html
├── GDD.md
├── assets.md
├── architecture.md
└── README.md
```

## Tecnologías

-   **Phaser 4.2.1:** framework utilizado para ejecutar el juego en el
    navegador.
-   **JavaScript:** lógica y comportamiento del prototipo.
-   **HTML5 y CSS:** estructura y presentación de la página web.
-   **GitHub Pages:** publicación de la versión web.

## Arquitectura

`Player` gestiona el movimiento, la orientación, el arma, los ataques, la espada reutilizable, la vida y el aura. `Enemy` gestiona los tipos de enemigo, su movimiento, animación y disparos. `Level` gestiona los grupos físicos, las colisiones, el HUD y las reglas de cada encuentro. `stages.js` contiene los parámetros de los niveles; `Boot`, `Menu` y `End` son las escenas de carga, inicio y resultado.

## Documentación

-   [Arquitectura — diagrama y descripción](architecture.md)

-   [GDD --- Documento de Diseño de Videojuego](GDD.md)
-   [Assets --- Recursos, dirección artística y licencias](assets.md)

## Autores y créditos

**Ligero Productions**

-   Ignacio Ligero Martín --- diseño y desarrollo del proyecto.

Los recursos externos y sus correspondientes autores/licencias se
detallan en [`assets.md`](assets.md). La atribución de herramientas y
librerías se mantiene conforme a sus respectivas licencias.

## Redes sociales

Por el momento, el proyecto no dispone de perfiles propios en redes
sociales.

## Aviso académico

Este videojuego se desarrolla como trabajo universitario con fines
docentes y de aprendizaje. No es un producto comercial. Las referencias
a la *Odisea* y a otras obras se realizan con fines de inspiración y
documentación del diseño.
