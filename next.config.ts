import type { NextConfig } from 'next'

const CABECERAS_SEGURIDAD = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Librerías de exportación y extracción: se cargan tal cual en Node, sin empaquetar.
  serverExternalPackages: ['@react-pdf/renderer', 'exceljs', 'unpdf', 'mammoth'],
  // El dominio anterior lleva al nuevo (los enlaces ya enviados a clientes siguen sirviendo). Las APIs
  // quedan fuera: el CRM las llama servidor a servidor y un salto de dominio le quitaría cabeceras.
  redirects: async () => [
    {
      source: '/:ruta((?!api/).*)',
      has: [{ type: 'host', value: 'creator.emprendimientum.com' }],
      destination: 'https://creator.byroncujano.company/:ruta',
      permanent: true,
    },
  ],
  headers: async () => [{ source: '/:ruta*', headers: CABECERAS_SEGURIDAD }],
}

export default nextConfig
