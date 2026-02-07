import AudioRecorder from '../AudioRecorder'
import { ThemeProvider } from '../ThemeProvider'

export default function AudioRecorderExample() {
  return (
    <ThemeProvider>
      <div className="p-8 bg-background min-h-screen">
        <AudioRecorder />
      </div>
    </ThemeProvider>
  )
}