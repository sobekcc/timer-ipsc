# Timer IPSC

App de práctica IPSC para tablet Android que se conecta por Bluetooth al shot timer **Special Pie M1A2+**.

## Qué hace

- **Tirar**: recibe los disparos del timer en vivo (tiempos y splits). Para cada pasada puntuás A/C/D/M por impacto, no-shoots, metales (cayó/miss) y procedurales. Calcula puntos y hit factor según Major o Minor.
- **Stage**: editor para dibujar la stage con blancos de papel, mini papel, no-shoots, poppers grandes y chicos, platos y placas de caer, metales colgantes, metal personalizado, mamparas, tachas/hard cover, línea de falta, posición de inicio y barriles.
- **Matches**: crear y editar matches (nombre, fecha, lugar, ubicación GPS y observaciones), stages y participantes con **orden de tiro** configurable (subir, bajar o sortear).
- **Tiradores**: lista con división, factor de potencia, categoría, WhatsApp y mail. Botón **¿Qué categoría?** que la calcula sola a partir del sexo y la fecha de nacimiento (reglamento IPSC 2026).
- **Clasificación** (se elige en cada match): *Práctica* (todos juntos) o *Por división y categoría* según el reglamento IPSC.
- **Resultados**: hit factor, puntos de stage y porcentajes por stage y en la general, con filtro por división. Botón **Enviar resultado** para mandarle a cada tirador su resultado por WhatsApp, por mail o por otra app.
- **Historial**: todas las pasadas con fecha, hora, ubicación GPS y observaciones. Exporta CSV y copia de seguridad JSON; también importa.

Funciona **sin internet** una vez instalada: los datos quedan guardados en la tablet.

## Instalar en la tablet (Samsung / Android)

1. Publicá esta carpeta con HTTPS. Bluetooth y GPS necesitan HTTPS. La forma más simple es **GitHub Pages**: en el repo, *Settings → Pages → Deploy from branch → main / (root)*.
2. En la tablet, abrí la dirección con **Chrome** (Samsung Internet no tiene Web Bluetooth).
3. Menú ⋮ → **Instalar app** (o *Agregar a pantalla principal*).
4. Activá **Bluetooth** y **Ubicación**. Cuando la app lo pida, permití *Dispositivos cercanos* y *Ubicación*.

> **Android vs iPhone:** para conectar el timer por Bluetooth el equipo tiene que ser **Android con Chrome**. En **iPhone/iPad**, Safari y Chrome **no tienen Web Bluetooth**, así que el timer no conecta: ahí se usa como visor/anotador (cargando el tiempo a mano) o con el navegador **Bluefy** (que sí trae Web Bluetooth en iOS). Dibujar stages, puntuar, GPS, historial, instalar como app y funcionar sin internet andan igual en iPhone.

## Usar el timer

1. Encendé el Special Pie (Bluetooth viene activado de fábrica).
2. En la app tocá **Conectar timer** y elegí el timer en la lista.
3. Iniciá cada pasada con el botón del timer. Los disparos aparecen solos y la pasada se cierra cuando parás el timer.
4. Puntuá y tocá **Guardar pasada**. Se pasa solo al siguiente tirador.

Si no tenés el timer a mano, podés cargar el tiempo a mano o usar **Simular disparos**.

## Protocolo Bluetooth

Servicio `FFF0`, característica de notificación `FFF1`. Las tramas van `F8 F9 … F9 F8`:

| Tipo | Trama | Significado |
|---|---|---|
| `0x34` | `F8 F9 34 id F9 F8` | Inicio de la pasada |
| `0x36` | `F8 F9 36 00 seg cs n xx F9 F8` | Disparo: tiempo = seg + cs/100 |
| `0x18` | `F8 F9 18 id F9 F8` | Fin de la pasada |

Fuente: el análisis del proyecto [jkesseler/sg-timer-led-display](https://github.com/jkesseler/sg-timer-led-display). Límite del timer: 255 s por pasada.

## Puntuación (IPSC)

| | Major | Minor |
|---|---|---|
| A | 5 | 5 |
| C | 4 | 3 |
| D | 2 | 1 |
| Metal caído | 5 | 5 |
| Miss / No-shoot / Procedural | −10 | −10 |

Hit factor = puntos ÷ tiempo. Puntos de stage = (HF ÷ mejor HF) × puntos máximos.

## Divisiones y categorías (reglamento IPSC de pistola)

- Divisiones: Open, Standard, Classic, Production, Production Optics, Optics, Revolver (y PCC aparte). Production, Production Optics y Optics puntúan solo Minor.
- Categorías: Overall, Lady, Lady Senior, Super Junior (menor de 16), Junior (menor de 21), Senior (+50), Super Senior (+60), Grand Senior (+70). Las edades se cuentan al primer día del match. Las categorías se comparan dentro de cada división.

Revisá el reglamento vigente en ipsc.org por si cambia algo.

## Archivos

- `index.html`: la app completa (HTML, CSS y JS sin compilar)
- `sw.js`: service worker para usarla sin internet
- `manifest.json` e `icons/`: instalación como app
- `fonts/`: tipografías Barlow (licencia SIL OFL, ver `fonts/OFL.txt`)
