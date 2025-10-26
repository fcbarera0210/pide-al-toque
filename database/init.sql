-- Crear usuario admin
INSERT INTO "User" (id, email, password, "createdAt", "updatedAt")
VALUES (
  'clx0000000000000000000000001',
  'admin@example.com',
  '$2a$10$rQ4bZBJZqBYoKGZ5tFJbZOPxQGXKbTZRmHYZXzH1NfPwfXxNvVqxS', -- bcrypt de 'admin123'
  NOW(),
  NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Crear configuración del local
INSERT INTO "LocalConfig" (id, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
VALUES (
  '1',
  'Mi Local',
  '54911123456789',
  '["Transferencia", "Efectivo", "Pago en local"]'::json,
  'Zona centro',
  'Lun-Vie: 9:00-21:00',
  '¡Hola! Mi nombre es [NOMBRE]

📝 Pedido:
[PEDIDO]

💰 Total: $[TOTAL]
📍 Dirección: [DIRECCION]
📱 Teléfono: [TELEFONO]
💳 Método de pago: [METODO]
📋 Notas: [NOTAS]',
  NOW(),
  NOW()
)
ON CONFLICT (id) DO NOTHING;

