import Header from '../Header'
import { ThemeProvider } from '../ThemeProvider'

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header onNavigate={(section) => console.log(`Navigate to: ${section}`)} />
        <div className="pt-20 p-8">
          <p className="text-foreground">Header example with navigation and theme toggle</p>
        </div>
      </div>
    </ThemeProvider>
  )
}