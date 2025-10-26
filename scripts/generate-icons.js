const fs = require('fs')
const { createCanvas } = require('canvas')

function generateIcon(size, filename) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')
  
  // Fondo verde
  ctx.fillStyle = '#16a34a'
  ctx.fillRect(0, 0, size, size)
  
  // Texto blanco con las iniciales "PAT" (Pide Al Toque)
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold ${size / 4}px Arial`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('PAT', size / 2, size / 2)
  
  // Guardar como PNG
  const buffer = canvas.toBuffer('image/png')
  fs.writeFileSync(`public/${filename}`, buffer)
  console.log(`✅ Icono ${filename} creado (${size}x${size})`)
}

// Crear directorio public si no existe
if (!fs.existsSync('public')) {
  fs.mkdirSync('public')
}

// Generar iconos
generateIcon(192, 'icon-192.png')
generateIcon(512, 'icon-512.png')

console.log('🎉 Iconos generados correctamente')

