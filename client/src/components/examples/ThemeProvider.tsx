import { ThemeProvider } from '../ThemeProvider'
import { Button } from '@/components/ui/button'
import { useTheme } from '../ThemeProvider'

function ThemeToggleDemo() {
  const { theme, setTheme } = useTheme()
  
  return (
    <div className="p-4 space-y-4">
      <p className="text-foreground">Current theme: {theme}</p>
      <Button 
        data-testid="button-theme-toggle"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        Toggle to {theme === 'dark' ? 'Light' : 'Dark'}
      </Button>
    </div>
  )
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <ThemeToggleDemo />
    </ThemeProvider>
  )
}