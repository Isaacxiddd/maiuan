import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inject-lcp',
      enforce: 'post',
      transformIndexHtml(html) {
        return html
          .replace(
            '<link rel="preload" as="image" href="/guayafood-frame.webp">',
            '<link rel="preload" as="image" href="/guayafood-frame.webp" fetchpriority="high">',
          )
          .replace(
            '<div id="root"></div>',
            // Placeholder LCP: reproduce el esqueleto del Hero para que el frame
            // caiga EXACTO donde queda el <video> (grid items-center + orden mobile).
            // El texto va en opacity:0 → reserva su espacio sin verse, así React lo
            // anima igual que siempre y no parpadea. El frame usa el mismo webp que
            // el poster del video → el swap a React es imperceptible.
            // Debe mantenerse en sync con src/components/Hero.tsx.
            `<div id="root"><section class="relative min-h-screen flex flex-col pt-[calc(var(--nav-h)+1rem)] md:pt-[calc(var(--nav-h)+2rem)]"><div class="w-full px-6 md:px-12 pt-6 pb-10 md:pt-10 md:pb-12 relative z-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center" style="max-width:72rem;margin-left:auto;margin-right:auto"><div class="flex flex-col max-md:contents md:col-start-1 md:row-start-1"><h1 class="font-sans text-[clamp(2rem,8vw,4rem)] leading-[1.1] tracking-normal mb-4 font-extrabold" style="opacity:0"><span class="text-[1.1em]">Tu negocio</span><br><span class="font-medium text-hero">merece</span><br><span class="text-[1.1em]">m&aacute;s consultas.</span></h1><p class="text-[var(--text-muted)] text-base mb-6 leading-relaxed font-light max-md:order-1" style="opacity:0"><span class="text-white/90 font-medium">Guayafood</span> pas&oacute; de vender solo por Instagram a tener un sitio propio que cobra y ordena los pedidos solo.</p><div class="flex gap-3 flex-wrap justify-center md:justify-start max-md:order-3 max-md:mt-6" style="opacity:0"><a class="relative bg-[var(--accent)] text-black text-sm md:text-base font-semibold px-7 py-3.5 rounded-full block overflow-hidden">Hablemos</a><a class="relative border border-[var(--border)] text-white/70 text-sm md:text-base px-7 py-3.5 rounded-md block overflow-hidden">Ver servicios &rarr;</a></div></div><div class="relative max-md:order-2 max-md:mt-6"><div class="relative border border-white/[0.08] bg-black shadow-2xl"><div class="block rounded-2xl overflow-hidden"><img src="/guayafood-frame.webp" alt="" class="w-full h-auto block" style="aspect-ratio:640/292;background:#080808" /></div></div><div class="absolute -bottom-4 left-10 right-10 h-8 rounded-full bg-black/40 blur-xl"></div></div></div></section></div>`,
          )
      },
    },
  ],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) return 'vendor-react'
          if (id.includes('node_modules/framer-motion')) return 'vendor-framer'
          if (id.includes('node_modules/animejs')) return 'vendor-animejs'
        },
      },
    },
  },
})
