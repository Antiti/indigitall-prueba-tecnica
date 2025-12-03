#!/bin/bash

echo "🧹 Limpiando proyecto..."
echo ""

# Detener y eliminar contenedores
echo "⏹️  Deteniendo contenedores..."
docker-compose down

if [ $? -ne 0 ]; then
  echo "❌ Error al detener contenedores"
  exit 1
fi

# Eliminar volúmenes
echo "🗑️  Eliminando volúmenes..."
docker-compose down -v

# Eliminar redes huérfanas
echo "🌐 Limpiando redes..."
docker network prune -f > /dev/null 2>&1

# Eliminar imágenes del proyecto
echo "🖼️  Eliminando imágenes del proyecto..."
docker images | grep "recruitment-test" | awk '{print $3}' | xargs -r docker rmi -f > /dev/null 2>&1

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║              ✅ LIMPIEZA COMPLETADA                       ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
echo "💡 Para volver a iniciar el proyecto: npm run docker:up"
echo ""
