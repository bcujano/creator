# Historial

## 23 de septiembre de 2026 — primera sesión (construcción y puesta en producción)

1. **Base** (`99461c7`): entrevista, material, diagnóstico con IA, propuesta con motor de precios, presentación, exportación en 5 formatos, catálogo con precios aprobados y módulos de crm-321, ajustes, rentabilidad, integración CRM, versionado y bitácora. Supabase propio, Vercel, dominio `creator.emprendimientum.com`.
2. **Infraestructura**: clave propia de CREATOR en crm-321 (permisos mínimos; commit `a07c5da` en crm-321). Claude como motor con fallback para el esquema grande y OpenAI de respaldo. Repos en GitHub y despliegue automático.
3. **Reunión con cliente** (`e14393f`): cuestionario nuevo (visión, necesidad, inversión, sondeos), formulario por pasos con datos legales, panel en vivo, precio negociable por ítem, acuerdo para firmar.
4. **Usabilidad** (`1f4b5ab`, `2f6f67a`): botón "Listo: analizar y diseñar"; la propuesta ya no queda vacía al terminar el análisis.
5. **Cifras fundamentadas** (`41e75f9`): factores con fuente, cálculo por código, "por cuantificar".
6. **Cierre** (`8aef6f3`, `e864e78`): paquete que eligió el cliente, 1–4 desembolsos, arreglo de habilitación del acuerdo.
7. **Módulos a medida** (`5b39aff`, `2cd3ca2`): primero con precio de la IA; luego redefinidos a pedido del usuario: solo herramientas nuevas, nombres claros, precio por tabla de complejidad.
8. **Orden y documentación**: estructura por función, CI, `CLAUDE.md` y `docs/`.

## 23 de septiembre de 2026 — segunda sesión

1. **A medida grandes:** tres esquemas de valoración con el caso de rutas (A mensualidad, B proyecto por entregables, C partir módulos). Pospuesto por Byron; queda como pendiente 1.
2. **Revisión del acuerdo ACU-2026-0012 (DKB Courier)**, editado a mano con los valores negociados; se detectaron inconsistencias y necesidades del cierre (pendiente 6).
3. **Numeración desde 127** (migración `0006`) y acuerdo de DKB corregido: número 0127, "$4.200", "portador", desglose de subtotal sin IVA + IVA 15 % en ambas tablas (precios con IVA incluido). Calendario negociado: $600 a la firma (23/09), $380 el 30/09 contra entrega del prototipo funcional (mensualidad de octubre), cuotas de $600 de octubre a marzo, $980 de noviembre a marzo, solo $380 desde abril 2027; plazo mínimo desde el 01/10/2026. Razón social corregida a DKB LTD. S.A.S. (acuerdo y ficha del cliente). Acuerdo listo para firmar.
4. **Presentación descargable en PDF** (`formato=presentacion`) con diapositiva "Lo acordado"; cierre hasta 12 cuotas; versiones con el mismo número (migración `0007`). DKB: versión 3 con los valores negociados (IVA incluido) y cierre de 7 cuotas; su presentación coincide con el acuerdo, que ahora cita la versión 3.

## 24 de septiembre de 2026

1. **Precio con IVA como cifra principal** en editor, presentación, PDF y PowerPoint.
2. **Brief "Arranque del proyecto (.md)"** en el cierre; generado el de DKB (`PROYECTO-AIU-2026-0127-DKB-courier.md`).

## 17 de octubre de 2026

1. **Análisis de Código F. en error**: nombres de modelo mal escritos en Ajustes desde el 06/10. Corregidos a `claude-sonnet-5-5` / `gpt-4.1-mini`, análisis re-ejecutado (v2, 64 s, propuesta AIU-2026-0129) y validación de modelos al guardar Ajustes.

2. **Modelos por tarea**: Opus 5.5 para el análisis (155 s medidos), Sonnet 5.5 como modelo rápido, gpt-4.1 de respaldo.
3. **Enfoque del sistema**: 8 áreas elegibles (hasta 3) en Nueva reunión, en la entrevista y en el formulario del cliente; preguntas, copiloto, análisis, portadas y brief se adaptan (migración `0008`, 4 pruebas nuevas).

## 18 de octubre de 2026

1. **Precio por valor de los módulos a medida** (elimina el tope de $900 y la tabla por complejidad): valor × 6 meses, referencia por facturación, piso de rentabilidad, justificación en el editor y retorno visible para el cliente. Recuperación en meses del paquete recomendado destacada. 9 pruebas nuevas. Validado con un análisis real (distribuidora de prueba: rutas $2.520).
2. **Punto de equilibrio** en Rentabilidad: costos fijos $900/mes (parámetro nuevo), clientes para cubrirlos y ganancia pura.

## 26 de octubre de 2026

1. **Propagación de cambios**: el CRM recibe cada novedad de la propuesta (nueva versión, cierre, estado, acuerdo); las propuestas aceptadas quedan congeladas ante cambios del catálogo; se corrigió la pérdida de la justificación de precio al guardar versiones.

## 6 de noviembre de 2026

1. **Revisión completa de crm-321** (4 frentes en paralelo) y alta de 10 herramientas nuevas de AiUDA al catálogo (más precios cargados en el CRM) con precio por valor.
2. **Habilidades** de cada herramienta existente (17 ítems), destacadas sin costo y fuera del alcance del acuerdo; diapositiva "Lo que trae cada herramienta".

Pendientes: ver `docs/ESTADO.md`.

## 28 de octubre de 2026 — autodiagnóstico desde la página personal

Byron: «el diagnóstico es gratis y debería ser automático en línea usando creator, se genera su diagnóstico real, se entrega todo lo
que entrega creator; ahí paga lo que lanza el creator o agenda una cita conmigo para conversar al respecto, pero le cuesta».

- **`POST /api/publico/autoservicio`** (clave compartida con crm-321, `x-webhook-secret` = `CRM_WEBHOOK_SECRET`): crm-321 crea el
  cliente y el levantamiento «Autodiagnóstico …» y recibe el enlace del formulario. La marca de autoservicio (referencia de la compra
  en el CRM y a dónde volver) va en `eventos` (acción `autoservicio`), sin cambiar el esquema (`server/autoservicio.ts`).
- Al **terminar el formulario** (`PUT /api/publico/f/[token]` con `terminado`), el análisis corre solo en segundo plano (`after`,
  una sola vez) y la pantalla final espera la propuesta (`/api/publico/f/[token]/estado`, `components/cliente/espera-diagnostico.tsx`).
- Con la propuesta lista se avisa a crm-321 (`POST /api/webhook/creator`, `diagnostico_listo`): enlace, paquetes con implementación y
  mensualidad con IVA (los del motor de precios), anticipo de Ajustes y el perfil (equipo e inversión) para el precio de la sesión.
  Cada aviso queda en `eventos` (`autoservicio_aviso_crm`).
- En `/p/[token]` de un autodiagnóstico, botón fijo «Siguiente paso» que vuelve a la página personal (`?diagnostico=…`), donde se
  paga el anticipo del paquete o la sesión con Byron.

**30 dic 2026 · Dominio nuevo.** Creator pasa a `https://creator.byroncujano.company`; el anterior redirige (salvo `/api`).
