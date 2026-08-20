/**
 * O site é publicado como HTML estático no GitHub Pages, num subdiretório
 * (github.io/<repo>/). BASE_PATH controla esse subdiretório; em dev fica
 * vazio para o servidor local responder na raiz.
 *
 *   NEXT_PUBLIC_BASE_PATH=/conexxio-proposta-samede npm run build
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === 'production' ? '/conexxio-proposta-samede' : '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  // `output: 'export'` não tem servidor para otimizar imagens sob demanda.
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
