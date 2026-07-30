import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'What Came First? | Precision Trims, Plants & Rescued Hens' },
      { name: 'description', content: 'A neighborhood barber shop with precision trims, exotic houseplants, and a lovingly cared-for flock of rescued hens.' },
      { name: 'theme-color', content: '#243b2d' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  )
}
