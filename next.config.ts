import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Dev indikator smeta na screenshotima koje gleda klijent. Greške u
  // kompilaciji i runtimeu i dalje se prijavljuju normalno.
  devIndicators: false,
}

export default nextConfig
