#!/bin/bash

echo "🚀 Iniciando proyecto..."
echo ""

# Levantar contenedores
echo "📦 Levantando contenedores Docker..."
docker-compose up -d 2>&1 | grep -v "WARNING: Image for service" | grep -v "Image for service"

# Verificar si docker-compose tuvo éxito (verificamos si los contenedores están corriendo)
docker-compose ps | grep -q "Up"
if [ $? -ne 0 ]; then
  echo "❌ Error al levantar los contenedores"
  exit 1
fi

echo ""
echo "⏳ Esperando a que PostgreSQL esté listo..."

# Esperar a que PostgreSQL esté listo (máximo 30 segundos)
max_attempts=30
attempt=0

while [ $attempt -lt $max_attempts ]; do
  # Verificar si PostgreSQL acepta conexiones
  docker-compose exec -T postgres pg_isready -U recruitment_user -d recruitment_db > /dev/null 2>&1
  
  if [ $? -eq 0 ]; then
    echo "✅ PostgreSQL está listo"
    break
  fi
  
  attempt=$((attempt + 1))
  echo -n "."
  sleep 1
done

if [ $attempt -eq $max_attempts ]; then
  echo ""
  echo "❌ PostgreSQL no respondió a tiempo"
  echo "💡 Intenta: docker-compose logs postgres"
  exit 1
fi

echo ""
echo "⏳ Esperando a que la aplicación esté lista..."

# Reiniciar la app para asegurar conexión
docker-compose restart app > /dev/null 2>&1

# Esperar a que la aplicación responda (máximo 15 segundos)
max_attempts=15
attempt=0

while [ $attempt -lt $max_attempts ]; do
  # Verificar el endpoint de health
  response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:30010/health 2>/dev/null)
  
  if [ "$response" = "200" ]; then
    echo "✅ Aplicación lista"
    break
  fi
  
  attempt=$((attempt + 1))
  echo -n "."
  sleep 1
done

if [ $attempt -eq $max_attempts ]; then
  echo ""
  echo "⚠️  La aplicación no respondió a tiempo"
  echo "💡 Verifica los logs: docker-compose logs app"
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║           ✅ PROYECTO INICIADO CORRECTAMENTE              ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
echo "🌐 API disponible en:      http://localhost:30010"
echo "📚 Documentación (Swagger): http://localhost:30010/api-docs"
echo "🏥 Health check:           http://localhost:30010/health"
echo ""
echo "📋 Comandos útiles:"
echo "  • Ver logs:              docker-compose logs -f app"
echo "  • Detener proyecto:      npm run docker:down"
echo "  • Reiniciar app:         docker-compose restart app"
echo ""
