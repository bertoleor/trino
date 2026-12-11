import { check, sleep } from 'k6'

/**
 * k6 Load Testing for TRINO E-commerce
 * 
 * Performance testing under load to validate:
 * - System stability under concurrent traffic
 * - Response time thresholds
 * - Black Friday readiness
 * 
 * Documentation: https://k6.io
 * 
 * Execute: k6 run tests/k6/load-test.js
 * CI: .github/workflows/k6-test.yml
 */

import http from 'k6/http'


/**
 * Configuration options:
 * 
 * Default: 50 VUs for 2 minutes (moderate traffic)
 * Black Friday: 200 VUs for 10 minutes
 * Payment spike: 100 VUs for 5 minutes
 * Recovery: 30 VUs for 1 minute
 */

export const options = {
  // Escenario: 50 usuarios virtuales por 2 minutos
  // Esto simula tráfico moderado, no el peak de Black Friday
  vus: 50,
  duration: '2m',

  // Alternativa: pico de tráfico (descomentar para Black Friday)
  // vus: 200,
  // duration: '10m',
}

export default function () {
  // Simular búsqueda de productos
  const res = http.get('https://tu-dominio.com/api/search?q=test')

  check(res, {
    'status es 200': (r) => r.status === 200,
    'tiempo de respuesta < 200ms': (r) => r.timings.waiting < 200,
  })

  // Simular vista de producto
  const productRes = http.get('https://tu-dominio.com/api/products/1')

  check(productRes, {
    'status es 200': (r) => productRes.status === 200,
  })

  // Simular carrito operations
  const cartRes = http.post(
    'https://tu-dominio.com/api/cart/add',
    JSON.stringify({ productId: 'prod-123', quantity: 1 }),
    { headers: { 'Content-Type': 'application/json' } }
  )

  check(cartRes, {
    'carrito add status 200': (r) => r.status === 200,
  })

  sleep(1) // Simular think time
}

/**
 * k6 summary output options (configure via environment or k6.conf)
 * 
 * Métricas críticas a monitorear:
 * 
 * | Métrica | Umbral | Qué mide |
 * |---------|--------|----------|
 * | HTTP_req_failed | < 1% | Percentage of requests that failed |
 * | HTTP_req_duration | p(95) < 500ms | 95th percentile response time |
 * | http_req_blocked | < 50ms | Time spent in DNS+TLS+connection setup |
 * | vus_max | ≤ configured VUs | Maximum concurrent virtual users |
 * | iteration_duration | p(95) < 2s | Time per iteration including think time |
 */

// Output configuration
export function handleSummary(data) {
  return {
    // JSON summary for CI
    'k6-summary.json': JSON.stringify(data),

    // Human-readable summary
    stdout: JSON.stringify(data, null, 2),
  }
}