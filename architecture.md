# Arquitectura de La Aurisea

El juego utiliza Phaser 4.2.1 y Arcade Physics. La escena `Level` se reutiliza para los seis encuentros, cambiando los datos del nivel en `stages.js`.

## Diagrama

```mermaid
flowchart TD
    G[game.js] --> B[Boot]
    B --> M[Menu]
    M --> L[Level]
    L --> P[Player]
    L --> E[Enemy]
    L --> S[stages.js]
    L --> F[End]
    F -->|Siguiente nivel o reintentar| L
    F -->|Volver al menú| M
    L -->|Volver al menú| M
```

Las flechas entre escenas representan transiciones; las flechas de `Level` hacia `Player`, `Enemy` y `stages.js` representan sus dependencias. `Player` y `Enemy` también acceden a los grupos físicos y métodos de la escena.

## Archivos

| Archivo | Responsabilidad |
| --- | --- |
| `src/game.js` | Configuración de Phaser y escenas. |
| `src/boot.js` | Carga de sprites y creación de animaciones. |
| `src/menu.js` | Menú de inicio. |
| `src/level.js` | Creación de la arena, grupos físicos, colisiones, enemigos, HUD, pausa y objetivos. |
| `src/player.js` | Movimiento, orientación, cambio de arma, ataques, vida y aura de Odiseo. |
| `src/enemy.js` | Movimiento, animaciones, disparos, daño y eliminación de enemigos. |
| `src/stages.js` | Parámetros de cada uno de los seis encuentros. |
| `src/end.js` | Resultado, reintento y avance entre encuentros. |

## Ejemplo: ataque del jugador

1. `Level.update()` llama a `Player.updateCombat()` si la partida no está pausada.
2. El jugador comprueba las teclas, el arma equipada y el tiempo desde el último ataque.
3. Con espada o lanza comprueba la distancia y el ángulo de los enemigos. Con arco crea una flecha en el grupo físico de la escena.
4. Cada enemigo que recibe daño ejecuta `takeHit()`. Si muere, avisa a `Level.enemyDefeated()`, que suma una baja y llama a `Player.addAura()`.
5. La escena comprueba las condiciones de victoria y derrota y cambia a `End` cuando corresponda.

Para mostrar la espada, `Player` reutiliza un grupo de tamaño máximo uno. El sprite permanece visible durante 200 ms y después se oculta con `killAndHide()`. La espada visual no es un collider: el daño se calcula por distancia y ángulo.
