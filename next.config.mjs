/** @type {import('next').NextConfig} */
import { withHydrationOverlay } from "@builder.io/react-hydration-overlay/next";
  
const nextConfig = {
    typescript:{
ignoreBuildErrors:true,
    },
    experimental:{
serverActions:{
    bodySizeLimit:'3mb'
},
serverComponentsExternalPackages:["mongoose"]
    },
    images:{
        remotePatterns:[
            {
                protocol:'https',
                hostname:'img.clerk.com'
            },
            {
                protocol:"https",
                hostname:"images.clerk.dev"
            },
            {
                protocol:"https",
                hostname:"uploadthing.com"
            },
            {
                protocol:"https",
                hostname:'placehold.co'
            },
        ],
        
    }
};
// Only enable hydration overlay in development mode
const isDev = process.env.NODE_ENV === 'development';

export default isDev
  ? withHydrationOverlay({ appRootSelector: "main" })(nextConfig)
  : nextConfig;
