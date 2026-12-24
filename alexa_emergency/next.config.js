/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  // El add-on se construye en el Supervisor; un aviso de estilo no debe tumbar el build.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
