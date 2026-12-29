# Clínica Sonrisa · Dra. Karina Rolón

Sitio público: https://sonrisa-karina.vercel.app
Panel privado: https://painel-karina-rolon.vercel.app

React + Vite + Supabase. Presentación en español, catálogo real conectado, agenda en cinco pasos, disponibilidad por duración, cuenta de paciente, solicitudes pendientes y consulta privada de citas. El panel administra servicios, horarios, bloqueos y confirmaciones. No hay Google Calendar.

## Verificación
Build aprobado y 4 pruebas unitarias aprobadas. HTTP 200 confirmado. El backend fue probado transaccionalmente con datos temporales revertidos. No hay pacientes de prueba persistentes.

## Antes de producción real
Configurar Site URL/redirect URL y SMTP en Supabase Auth, seleccionar días de atención desde el panel, confirmar duración de cada servicio y ejecutar la prueba completa con un correo de paciente autorizado. No se inventaron días de atención. Ver https://supabase.com/docs/guides/auth/auth-smtp.

La imagen de presentación proviene del repositorio anterior autorizado; confirmar material antes de entrega. No se han inventado testimonios ni precios. La política de privacidad requiere revisión de la clínica.

## Desarrollo
npm ci / npm test / npm run dev / npm run build.
Solo claves publicables en el cliente. Datos de pacientes protegidos en el backend; no usar claves privadas.

## Ficha odontológica (rama de revisión)
El paso Datos incorpora la ficha de ingreso en español, sin firma electrónica. El envío de información voluntaria y la reserva se realizan en una única transacción mediante `karina_patient_booking_with_intake`. Requiere la migración `database/clinical_intake.sql` del repositorio del panel. No habilitar en producción hasta aprobar las pruebas de acceso, reserva y privacidad y confirmar el flujo con la clínica.
