// next.config.ts
// next configuration file

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    experimental: {
        agentUpgrade: false,
    },
    agentRules: false
}

export default nextConfig;
