# Licencias de terceros y procedencia de activos

Sitio: vmdev.lat (estático, HTML/CSS/JS sin dependencias de ejecución).
Alcance de la revisión: `package.json`, `package-lock.json`, `assets/`, `Victor_Salgado_CV.pdf`, `index.html`, `privacy.html`, `terms.html`, `testing/`, `404.html`, `styles.css`, `main.js`.
Criterio: no se asigna ninguna licencia que no conste en un archivo del repositorio. Lo no verificable se marca **pendiente de confirmar** o **para revisión jurídica** (ver `docs/PREGUNTAS-ABOGADO.md`).

## 1. Dependencias de software

| Nombre | Versión | Licencia | Observación |
|---|---|---|---|
| (ninguna) | n/a | n/a | `package.json` no declara `dependencies` ni `devDependencies`; `package-lock.json` (lockfileVersion 3) contiene solo el paquete raíz. No hay `node_modules`. |

Resultado: sin dependencias de npm, por lo que no existe licencia copyleft fuerte (GPL/AGPL/SSPL) ni desconocida en la cadena de dependencias. No se carga código de terceros desde CDN (ver política de privacidad: sin scripts remotos). Los flujos de GitHub Actions (`.github/workflows/ci.yml`) y Dependabot no se distribuyen con el sitio.

## 2. Fuentes tipográficas (autoalojadas)

| Archivo | Familia | Licencia | Evidencia en el repositorio |
|---|---|---|---|
| `assets/fonts/archivo.woff2` | Archivo (The Archivo Project Authors, Omnibus-Type) | SIL Open Font License 1.1 | `assets/fonts/OFL-Archivo.txt` |
| `assets/fonts/shoulders-800.woff2` | Big Shoulders, peso 800 (The Big Shoulders Project Authors, Xotype) | SIL Open Font License 1.1 | `assets/fonts/OFL-BigShoulders.txt` |

La OFL 1.1 permite uso comercial, incrustación web y redistribución, sin venta aislada de la fuente y conservando el aviso de copyright y el texto de la licencia (presentes). Pendiente de confirmar: que los `.woff2` sean copias sin modificar o que, si se subconjuntaron, no se haya reutilizado un Nombre Reservado (las OFL del repositorio no declaran uno).

## 3. Imágenes, íconos y logotipos

| Activo | Uso | Origen | Licencia / estado |
|---|---|---|---|
| `assets/vm.svg`, `assets/favicon.svg` | Logotipo y favicon | Trazado vectorial propio del sitio (monograma "vm") | Autoría propia; cubierto por MIT salvo reserva de marca (ver sección 6). |
| `assets/apple-touch-180.png`, `icon-192.png`, `icon-512.png` | Íconos de dispositivo y manifiesto | Derivados del logotipo propio | Autoría propia. |
| `assets/vm-blur.webp`, `assets/og.png` | Fondo y tarjeta social | Derivados del logotipo propio | Autoría propia. Pendiente de confirmar por el titular que `og.png` no incorpora recursos de terceros. |
| `assets/work/*.webp` (9) | Capturas de proyectos propios (StockReserv, EmpleaTech, FacturAutentico, TriApp, TriIA, Draft Printer, Webqualizer, The Road, eGPU) | Capturas de repositorios del titular | Autoría propia en lo que respecta a la interfaz del titular. Pendiente de confirmar por el titular: confirmar que ninguna captura contiene marcas, imágenes o texto de terceros; `empleatech.webp` y `egpu.webp` en particular. |
| `assets/testing/1_hero_gtx_on_dock.jpg`, `6_gtx1630_card.jpg`, `7_cable_puzzle.jpg`, `8_final_desk.jpg` | Fotografías del artículo de hardware | Se presumen fotografías propias | Pendiente de confirmar por el titular: confirmar autoría. Contienen productos de terceros (marcas AOOSTAR, MSI); uso descriptivo/nominativo. |
| `assets/testing/2_generated_image.png` | Captura con una imagen generada por Stable Diffusion | Salida de un modelo de IA ejecutado localmente | **Riesgo.** Se desconoce el checkpoint y su licencia (los modelos SD 1.x se distribuyen bajo CreativeML OpenRAIL-M u otras con restricciones de uso). La imagen muestra un rostro fotorrealista generado, en una captura que además incluye interfaces de terceros. Pendiente de confirmar por el titular: nombre y licencia del checkpoint / Para revisión jurídica.. |
| `assets/testing/3_console_259s.png`, `4_workflow.png`, `2_generated_image.png`, `5_nvidia_panel.png` | Capturas de pantalla | Interfaces de ComfyUI (GPL-3.0), HWiNFO, Administrador de tareas de Windows y aplicación NVIDIA | **Riesgo bajo-medio.** Capturas de software de terceros con fines de documentación técnica; no hay licencia de reutilización de esas interfaces en el repositorio. Los términos de HWiNFO, NVIDIA y Microsoft sobre reproducción de capturas no se verificaron. Para revisión jurídica.. La captura 2 muestra además la barra de marcadores del navegador y el nombre de usuario "Tiggreee"; valorar recorte. |

## 4. Marcas y logotipos de terceros

| Elemento | Dónde | Hallazgo |
|---|---|---|
| Logotipo de Google | No existe en el repositorio | Solo hay un enlace de texto a la Chrome Web Store (`index.html`); no se reproduce ningún logotipo. |
| Nombres de marca (AOOSTAR, MSI, NVIDIA, GeForce, ComfyUI, Stable Diffusion, Chrome, GitHub, LinkedIn) | `index.html`, `testing/` | Uso nominativo en texto. Se recomienda una nota de que las marcas pertenecen a sus titulares y no implican afiliación. Para revisión jurídica. |

## 5. Documentos y activos sin referencia

| Archivo | Estado |
|---|---|
| `Victor_Salgado_CV.pdf` | Documento propio enlazado desde `index.html`. Contiene datos personales del titular, publicados por su decisión. Sin licencia de reutilización declarada; el MIT del repositorio no debería interpretarse como cesión del currículum. |
| `assets/1000046563.jpg`, `1sstlogo.png`, `2ndlogo.png`, `3rdlogo.png`, `header-logo.webp`, `logotab1.png`, `logotab2.png` | **No están referenciados** por ningún HTML, CSS, JS ni manifiesto, pero se sirven públicamente por GitHub Pages. Origen no documentado; el historial indica que provienen de rediseños anteriores y que `header-logo.webp` lo incorporó un bot de GitHub (commit "swap in refreshed header logo"). **Riesgo:** sin procedencia ni licencia verificables. Pendiente de confirmar por el titular: confirmar autoría o retirar del repositorio. No se eliminaron en esta revisión. |

## 6. Licencia del repositorio (`LICENSE`)

- `LICENSE` es MIT, Copyright (c) 2026 Victor Salgado. Es coherente con un sitio sin dependencias y con el uso comercial del código propio (HTML, CSS, JS).
- Incoherencia potencial: el MIT cubre "el Software" del repositorio completo, pero el repositorio contiene activos de terceros o de procedencia no verificada (secciones 3 y 5) sobre los que el titular no puede conceder licencia. Se recomienda precisar que la licencia MIT aplica al código propio, y que el logotipo, el currículum, las fotografías y las capturas se reservan o se rigen por sus licencias de origen. Para revisión jurídica.
- Los textos OFL de las fuentes ya se conservan junto a los archivos, como exige la OFL.
- Nota: el sitio permite ver el código fuente; las marcas "vmDev" y el logotipo "vm" no tienen registro marcario declarado en el repositorio. Sin registro marcario declarado.

## 7. Resumen de riesgos

1. Alto-medio: imagen generada por IA y capturas de software de terceros en `assets/testing/` sin licencia documentada.
2. Medio: siete imágenes sin referencia y de origen desconocido publicadas en `assets/`.
3. Bajo: marcas de terceros en texto sin descargo de afiliación.
4. Bajo: alcance de la licencia MIT frente a activos no propios.
5. Sin riesgo detectado: dependencias de software (ninguna) y fuentes (OFL 1.1).
