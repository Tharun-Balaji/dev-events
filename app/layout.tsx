import type { Metadata } from 'next';
import { Schibsted_Grotesk, Martian_Mono } from 'next/font/google';
import './globals.css';
import LightRays from '@/components/LightRays';
import Navbar from '@/components/NavBar';

const schibstedGrotesk = Schibsted_Grotesk({
  variable: '--font-schibsted-grotesk',
  subsets: ['latin'],
});

const martianMono = Martian_Mono({
  variable: '--font-martian-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'DevEvent',
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
        <Navbar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
            // The origin of the light rays, can be top-left, top-right, top-center, top-center-offset, left, right, bottom-left, bottom-center, or bottom-right.
            raysOrigin="top-center-offset"
            // The color of the light rays.
            raysColor="#5dfeca"
            // The speed of the light rays, higher values will make the light rays move faster.
            raysSpeed={0.5}
            // The spread of the light rays, higher values will make the light rays spread more.
            lightSpread={0.9}
            // The length of the light rays, higher values will make the light rays longer.
            rayLength={1.4}
            // Whether or not the light rays should follow the mouse.
            followMouse={true}
            // The influence of the mouse on the light rays, higher values will make the light rays move more when the mouse is moved.
            mouseInfluence={0.02}
            // The amount of noise to add to the light rays, higher values will make the light rays more noisy.
            noiseAmount={0.0}
            // The amount of distortion to add to the light rays, higher values will make the light rays more distorted.
            distortion={0.01}
          />
        </div>
        <main>{children}</main>
      </body>
    </html>
  );
}
