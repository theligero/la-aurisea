# ***La Aurisea***

Documento de diseño de videojuego (GDD)
- Ligero Productions
- https://github.com/theligero/la-aurisea
- Versión 3.0 – 11 de diciembre de 2026

| Resumen: Odiseo regresa a Ítaca tras la guerra de Troya y debe sobrevivir a las amenazas de su viaje. |  |
| :---- | :---- |
| Géneros: 2D Horde / Arena Survival | Modos: Un jugador |
| Público objetivo: Público general interesado en acción arcade y mitología. Edad, sexo, región e idioma: sin segmentación excluyente; interfaz en español. | Plataformas: PC / Chromium<br>Requisitos: navegador compatible y equipo capaz de ejecutar Phaser 4.2.1\. |
| Cantidades: 6 escenarios, 3 armas, 1 protagonista. Varias familias de enemigos. | Hitos: Concepto y GDD inicial: septiembre de 2026 Rediseño Hito 2: octubre de 2026. Producción: según planificación académica. Lanzamiento: no definido |

## **Descripción**

La Aurisea es un videojuego 2D de acción y supervivencia por oleadas inspirado libremente en episodios de la Odisea de Homero. El jugador controla a Odiseo durante su regreso a Ítaca y se enfrenta a enemigos vinculados a los lugares y criaturas de su viaje. La propuesta conserva el planteamiento original de supervivencia y el medidor de aura, pero amplía el combate con una tercera arma y convierte el campo de juego en una arena cenital donde las amenazas pueden llegar desde distintas direcciones.  
El proyecto mantiene un alcance deliberadamente acotado para su desarrollo en Phaser 4.2.1: un jugador, arenas cerradas, cámara fija, enemigos con comportamientos sencillos y seis escenarios diferenciados principalmente por su ambientación, composición de enemigos y condiciones de combate. La adaptación toma licencias respecto al poema para convertir episodios narrativos en encuentros jugables.

| Logotipo y portada del juego |
| ----- |
| ![Portada del juego](assets/screenshots/portada.png) |

# **Aspectos generales**

La experiencia propuesta conserva la esencia de La Aurisea: sobrevivir a sucesivas amenazas durante el viaje de Odiseo hacia Ítaca. El cambio principal respecto a la versión anterior es espacial y no narrativo: en lugar de recibir enemigos únicamente por la derecha, Odiseo se sitúa aproximadamente en el centro de una arena y puede desplazarse libremente en cuatro direcciones. Los enemigos aparecen desde distintos puntos del perímetro y avanzan hacia él.  
El jugador debe gestionar tres armas complementarias. La espada es eficaz a corta distancia, la lanza permite atacar en línea recta a distancia intermedia y el arco permite eliminar amenazas desde lejos mediante proyectiles. El medidor de aura continúa siendo un elemento central: aumenta al derrotar enemigos y disminuye al recibir impactos.  
La estructura sigue siendo de un jugador y por escenarios. Los niveles alternan supervivencia por tiempo, encuentros especiales y un desafío final con reglas propias. La ambientación y los enemigos cambian para representar episodios del viaje, sin exigir sistemas completamente distintos en cada fase.

| Vista general |
| ----- |
| ![Partida típica](assets/screenshots/gameplay.png) *Esquema conceptual: Odiseo en el centro y entradas de enemigos distribuidas por el perímetro.* |

## **Relato breve y parcial de una partida típica** 

Al comenzar una fase, Odiseo aparece en el centro de la arena. Los primeros enemigos entran desde los límites del escenario y avanzan hacia él. El jugador se desplaza con WASD, orienta el ataque con la última dirección de movimiento y cambia de arma según la distancia y la disposición de los adversarios. Si varios enemigos se aproximan, puede utilizar la espada para responder a corta distancia; si se alinean, la lanza permite atravesarlos; si una amenaza permanece alejada, el arco ofrece una respuesta a distancia.  
Cada baja contribuye al aura y a la puntuación. Recibir daño reduce la vida y también parte del aura acumulada. En los escenarios estándar, el objetivo consiste en resistir hasta que termine el tiempo y alcanzar el umbral de aura. En Ítaca, el combate final limita a Odiseo al arco, pero le concede flechas ilimitadas para que la dificultad dependa del apuntado y del posicionamiento.

# **Jugabilidad**

La jugabilidad se organiza alrededor de cuatro acciones constantes: moverse, orientarse, atacar y elegir el arma adecuada. La cámara fija permite observar la arena completa y anticipar la aproximación de enemigos desde diferentes direcciones. El sistema reutiliza familias de comportamiento para mantener el alcance de producción controlado.

## **Mecánica**

   ### **Mecánicas del personaje**

Odiseo puede moverse en cuatro direcciones mediante `W`, `A`, `S`, `D`, o las flechas. Solo se permite el movimiento en un eje a la vez. No se contempla salto. El personaje dispone de una barra de vida y de un medidor de aura independientes.  
El combate dispone de tres armas seleccionables: espada, lanza y arco. La espada ejecuta un ataque corto en arco frente al personaje; la lanza realiza una estocada lineal de alcance medio que puede atravesar enemigos alineados; el arco dispara un proyectil en la dirección de apuntado. Cada ataque tiene un tiempo de reutilización para evitar que pueda ejecutarse de forma ilimitada e instantánea.  
Cuando Odiseo recibe un impacto, pierde vida y parte del aura acumulada. Se recomienda una breve ventana de invulnerabilidad tras el daño, acompañada de parpadeo o cambio de color, para que los impactos simultáneos no resulten injustos. Al llegar la vida a cero, la partida termina.

### **Mecánicas de escenario**

Cada nivel se desarrolla en una arena cerrada con límites que impiden abandonar el área de juego. Los enemigos aparecen desde puntos distribuidos por el perímetro; el sistema debe evitar que aparezcan directamente encima de Odiseo o a una distancia que haga inevitable recibir daño. Los escenarios pueden incluir elementos decorativos, pero no se requieren obstáculos complejos ni destrucción del entorno.  
Los enemigos se agrupan por comportamiento: perseguidores que avanzan hacia Odiseo, enemigos de alcance que disparan proyectiles, enemigos rápidos con poca resistencia, enemigos resistentes y jefes con ataques anunciados. Algunos escenarios incorporan zonas de peligro temporales, resueltas mediante indicadores visuales y áreas de impacto sencillas.

### **Controles**

WASD o flechas: movimiento. Espacio: atacar en la última dirección de movimiento. Teclas 1, 2 y 3: seleccionar espada, lanza y arco, respectivamente. ESC: pausar. El cambio de arma queda reflejado en el HUD; durante la animación de espada se bloquea brevemente.

### **Cámara**

La cámara es fija y cenital (top-down), mostrando la arena completa durante el combate. No sigue a Odiseo. El encuadre debe permitir distinguir al jugador, enemigos y proyectiles, así como anticipar entradas desde cualquier lado de la pantalla. La escala de los sprites y el tamaño del escenario se ajustarán para mantener una lectura clara.

## **Dinámica**

En los escenarios estándar, el jugador debe sobrevivir hasta que finalice el temporizador y alcanzar el umbral mínimo de aura establecido para esa fase. El aura aumenta al derrotar enemigos y disminuye al recibir daño. Si la vida llega a cero, se produce la derrota. La puntuación se calcula principalmente a partir de los enemigos eliminados y es independiente del requisito de aura.  
El sexto escenario funciona de manera diferente: no utiliza el temporizador habitual, sino un conjunto finito de oleadas. La victoria se obtiene al derrotar a todos los pretendientes. La espada y la lanza quedan deshabilitadas y el arco dispone de munición ilimitada. La cadencia de disparo se mantiene para que el jugador deba apuntar y reposicionarse.

## **Estética**

Se propone abandonar la animación manual de stickmans y utilizar sprites 2D existentes, preferiblemente pertenecientes a un mismo pack o a packs de estilo compatible. Se priorizará una perspectiva cenital y animaciones básicas de reposo, desplazamiento, ataque, daño y muerte. La ambientación debe evocar la mitología griega mediante fondos, arquitectura, vegetación y paletas diferenciadas para cada localización.  
La coherencia visual tiene prioridad sobre la cantidad de recursos. Antes de integrar un asset se comprobarán su licencia, autoría, resolución y compatibilidad con el resto del juego. Se consideran fuentes de búsqueda itch.io Game Assets, OpenGameArt, Kenney y CraftPix; no se presupone que todos sus recursos sean gratuitos ni que compartan licencia.

# **Menús y modos de juego** 

La Aurisea es una experiencia para un jugador. El menú principal ofrecerá iniciar partida, opciones y créditos. Si el alcance lo permite, podrá añadirse selección de nivel para pruebas. Durante la partida habrá pausa, reintento y retorno al menú. Tras completar un nivel se mostrará el resultado y la posibilidad de continuar; tras la derrota, la opción de reintentar.

## **Configuración**

La configuración mínima contempla volumen general, música y efectos de sonido. La resolución se adaptará al tamaño de la ventana del navegador. La reasignación de controles y opciones avanzadas de accesibilidad quedan como mejoras opcionales.

## **Interfaz y control**  

El HUD mantiene el medidor de aura en la parte superior izquierda y el temporizador en la parte superior derecha. Se añade o hace explícita una barra de vida para comunicar el daño recibido. En la zona inferior se mostrará el arma equipada y, cuando proceda, la munición disponible. En las fases estándar, el contador superior indica el tiempo restante; en Ítaca puede sustituirse por el número de oleada o enemigos restantes.  
La interfaz debe dejar claro qué arma está seleccionada. En el último nivel, el arco mostrará munición ilimitada y las ranuras de espada y lanza aparecerán deshabilitadas. El feedback de daño incluirá reducción de vida, cambio visual del personaje y sonido.

# **Contenido**

Los recursos necesarios incluyen sprites de Odiseo y enemigos, fondos o tilesets para seis localizaciones, proyectiles, efectos visuales de impacto y ataques, iconos de HUD, música ambiental y efectos de sonido. Se priorizarán recursos reutilizables y coherentes entre sí. Se mantendrá un registro de autor, URL y licencia de cada recurso externo.

## **Historia**

La Aurisea adapta libremente el regreso de Odiseo desde Troya hasta Ítaca. Tras diez años de guerra, el héroe emprende el viaje de vuelta, pero su camino queda interrumpido por criaturas, fuerzas sobrenaturales y peligros del mar. La idea del aura se conserva como representación simbólica del desgaste del viaje y de la esperanza de recuperar el hogar.  
La campaña selecciona episodios reconocibles y los convierte en encuentros de supervivencia. No se pretende reproducir literalmente el poema: algunos acontecimientos que en Homero son pruebas de navegación, astucia o resistencia se reinterpretan como arenas de combate. El viaje culmina en Ítaca, donde Odiseo encuentra su palacio ocupado por los pretendientes de Penélope y debe recuperar su hogar.

## **Niveles**

La campaña se compone de seis escenarios. Troya, las Sirenas y Escila y Caribdis utilizan tiempo y aura. Polifemo y Circe requieren derrotar al jefe y a los refuerzos restantes; Ítaca exige eliminar 16 enemigos solo con arco.

- **Troya — Las últimas llamas**. Arena introductoria entre ruinas y restos de la ciudad. Aparecen soldados básicos, lanceros y arqueros. Se habilitan espada, lanza y arco. Las oleadas son de baja densidad y enseñan movimiento, cambio de arma, daño y aura. Victoria: sobrevivir al temporizador y alcanzar el umbral de aura.  
- **La cueva de Polifemo — Nadie**. Cueva rocosa que sirve de escenario para el primer enfrentamiento especial. Polifemo actúa como jefe resistente, con un golpe frontal o de área anunciado antes de ejecutarse y una breve ventana de recuperación. Se mantienen las tres armas. Victoria: derrotar a Polifemo y completar el encuentro.  
- **Las Sirenas** — El canto de la perdición. Arena marítima o cubierta de una embarcación. Las Sirenas atacan desde la distancia y pueden aplicar una ralentización breve o generar una zona de peligro anunciada; criaturas marinas menores presionan al jugador. Se mantienen las tres armas. Victoria: superar las oleadas y alcanzar el aura mínima antes de acabar el tiempo.   
- **Eea — La isla de Circe**. Claro de bosque encantado con ruinas y elementos alquímicos. Circe alterna proyectiles mágicos con invocaciones de criaturas transformadas. Sus ataques de zona se anuncian visualmente. Se mantienen las tres armas. Victoria: derrotar a Circe y a las criaturas activas.   
- **Escila y Caribdis — Entre dos peligros**. Arena costera o cubierta de barco junto a un estrecho. Escila genera golpes rápidos en zonas concretas y Caribdis crea un remolino representado mediante un área temporal de atracción o daño. Se mantienen las tres armas. Victoria: resistir la fase de mayor presión y alcanzar el aura mínima.   
- **Ítaca — El salón de los pretendientes**. Interior del palacio con columnas y mobiliario griego. Aparecen pretendientes comunes, armados y resistentes en oleadas finitas. Odiseo solo puede utilizar el arco, pero dispone de flechas ilimitadas. No hay temporizador de supervivencia estándar. Victoria: eliminar a todos los pretendientes. 

## **Personajes y enemigos**

Odiseo es el único personaje controlable. Su conjunto mínimo de animaciones comprende reposo, desplazamiento, ataque, recepción de daño y muerte. Debe ser reconocible frente a los enemigos y mantener una orientación coherente con el apuntado.  
Las familias de enemigos se definen por comportamiento y pueden reutilizarse en diferentes escenarios: (1) perseguidor básico, que avanza directamente hacia Odiseo; (2) enemigo de alcance, que mantiene distancia y dispara; (3) enemigo rápido, que se aproxima con mayor velocidad y poca resistencia; (4) enemigo resistente, lento y con más vida; y (5) jefe, con mayor tamaño, vida y uno o dos ataques telegráficos.  
Polifemo y Circe son los encuentros principales de jefe. Las Sirenas y las amenazas de Escila y Caribdis se implementan mediante comportamientos de alcance o zonas de peligro. Los pretendientes de Ítaca reutilizan las familias de perseguidor y resistente para mantener el alcance de producción controlado.

## **Objetos**

El arsenal se compone de tres armas. La espada ejecuta un ataque corto en arco frente a Odiseo: tiene una cadencia relativamente alta y está pensada para enemigos cercanos. La lanza ejecuta una estocada frontal de alcance medio; puede atravesar enemigos alineados, pero su cadencia será menor. El arco dispara proyectiles dirigidos y permite atacar a distancia, con una cadencia moderada.  
![Alcance de las armas](assets/screenshots/alcance-armas.png)  
*Esquema comparativo de alcance y función de espada, lanza y arco.*  
En el Hito 3 las flechas son ilimitadas en todos los niveles. Espada y lanza no utilizan munición; su limitación principal es el tiempo de reutilización.  
Los demás elementos son los límites de arena, puntos de aparición, proyectiles, zonas temporales de peligro y decoración. No se contempla inventario, compra de armas ni recogida de equipamiento durante la partida.

## **Referencias**

* **Call of Duty: World at War** (2008). Referencia para la estructura de supervivencia por oleadas.  
* **Vampire Survivors** (2022). Referencia contemporánea para presión espacial, lectura de hordas y supervivencia en arena.  
* Homero, Odisea. Fuente literaria principal de los episodios narrativos, adaptados libremente al formato de combate.  
* itch.io Game Assets: [https\://itch.io/game-assets](https://itch.io/game-assets)  
* OpenGameArt: [https\://opengameart.org/](https://opengameart.org/)  
* Kenney: [https\://kenney.nl/assets](https://kenney.nl/assets)  
* CraftPix: [https\://craftpix.net/](https://craftpix.net/)


## Estado de implementación — Hito 3

Las descripciones anteriores son el diseño previsto; esta sección recoge lo que funciona en la versión entregada.

- Campaña de seis arenas, con fondos geométricos y paletas distintas. Los jefes son variantes de mayor tamaño y resistencia de los enemigos existentes; no disponen aún de arte propio ni de ataques anunciados especiales.
- Movimiento en cuatro direcciones y ataque con espacio. Espada con animación de 200 ms y sprite reutilizado mediante un grupo de tamaño máximo uno. Lanza mediante indicador de estocada y arco con proyectiles. El daño de espada y lanza se comprueba por distancia y ángulo una sola vez por ataque.
- Enemigos provisionales con sprites de Octorok naranja (perseguidor y rápido) y azul (tirador), animaciones verticales y laterales. El tamaño diferencia a rápidos y jefes.
- Vida y aura independientes; cada baja suma 10 de aura y cada impacto resta 8. Troya y Sirenas: 40 s y 40 de aura; Escila y Caribdis: 45 s y 50 de aura. Ítaca: 16 bajas, arco obligatorio.
- Pendientes respecto al diseño original: fondos específicos, arte propio, audio y ajuste de dificultad. Los PDF anteriores conservan el diseño histórico de los hitos previos.
