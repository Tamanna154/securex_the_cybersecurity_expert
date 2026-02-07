import Hero from '../Hero'
import { ThemeProvider } from '../ThemeProvider'

export default function HeroExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <Hero onGetStarted={() => console.log('Get started clicked from Hero')} />
      </div>
    </ThemeProvider>
  )
}