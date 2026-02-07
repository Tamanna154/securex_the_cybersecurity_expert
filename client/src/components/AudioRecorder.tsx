import { useState, useRef, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import wsManager from "@/lib/websocket";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Mic, 
  Square, 
  Play, 
  Pause,
  Download,
  RotateCcw,
  Activity
} from "lucide-react";

type RecordingState = 'idle' | 'recording' | 'stopped' | 'analyzing' | 'complete';

interface AnalysisResult {
  fraudProbability: number;
  confidence: number;
  riskLevel: 'low' | 'medium' | 'high';
  duration: number;
}

export default function AudioRecorder() {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const [sessionId, setSessionId] = useState<string>('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    // Subscribe to WebSocket analysis updates
    const unsubscribeComplete = wsManager.on('analysis_complete', (data) => {
      if (data.sessionId === sessionId) {
        setAnalysisResult({
          fraudProbability: data.result.fraudProbability,
          confidence: data.result.confidence,
          riskLevel: data.result.riskLevel,
          duration: duration
        });
        setRecordingState('complete');
      }
    });
    
    const unsubscribeError = wsManager.on('analysis_error', (data) => {
      if (data.sessionId === sessionId) {
        console.error('Analysis failed:', data.error);
        setRecordingState('stopped');
      }
    });
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
      unsubscribeComplete();
      unsubscribeError();
    };
  }, [sessionId]); // Removed duration to prevent re-subscriptions

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { 
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });

      // Setup audio analysis
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      // Start waveform visualization
      const updateWaveform = () => {
        if (analyserRef.current && recordingState === 'recording') {
          analyserRef.current.getByteFrequencyData(dataArray);
          setWaveformData(Array.from(dataArray));
          animationRef.current = requestAnimationFrame(updateWaveform);
        }
      };
      updateWaveform();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setRecordingState('recording');
      
      // Start duration counter
      setDuration(0);
      intervalRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

      console.log('Recording started');
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recordingState === 'recording') {
      mediaRecorderRef.current.stop();
      setRecordingState('stopped');
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      
      console.log('Recording stopped');
    }
  };

  const playAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const analyzeAudio = async () => {
    if (!audioBlob) return;

    setRecordingState('analyzing');
    console.log('Analyzing audio...');

    try {
      // Convert blob to base64
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      
      reader.onload = async () => {
        const audioData = reader.result as string;
        
        // Send to backend for analysis
        const response = await fetch('/api/analyze-recording', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            audioData,
            filename: `recording-${Date.now()}.wav`,
            duration: duration
          }),
        });
        
        if (!response.ok) {
          throw new Error(`Analysis failed: ${response.statusText}`);
        }
        
        const result = await response.json();
        setSessionId(result.sessionId);
        
        // Subscribe to WebSocket updates for this session
        wsManager.subscribe(result.sessionId);
      };
      
      reader.onerror = () => {
        console.error('Failed to read audio blob');
        setRecordingState('stopped');
      };
      
    } catch (error) {
      console.error('Analysis failed:', error);
      setRecordingState('stopped');
    }
  };

  const resetRecording = () => {
    setRecordingState('idle');
    setAudioBlob(null);
    setAudioUrl('');
    setDuration(0);
    setIsPlaying(false);
    setAnalysisResult(null);
    setWaveformData([]);
    setSessionId('');
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

  const downloadAudio = () => {
    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `securex-recording-${Date.now()}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="w-5 h-5" />
            Live Audio Recording
          </CardTitle>
          <CardDescription>
            Record audio directly in your browser for real-time fraud analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Recording Controls */}
          <div className="flex flex-col items-center space-y-4">
            {/* Waveform Visualization */}
            {recordingState === 'recording' && (
              <div className="flex items-center justify-center h-16 w-full bg-muted/30 rounded-lg p-4 overflow-hidden">
                <div className="flex items-end gap-1 h-full">
                  {waveformData.slice(0, 32).map((value, index) => (
                    <div
                      key={index}
                      className="bg-primary rounded-t-sm transition-all duration-100 min-h-1"
                      style={{
                        height: `${Math.max((value / 255) * 100, 4)}%`,
                        width: '4px'
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Duration Display */}
            {(recordingState === 'recording' || recordingState === 'stopped') && (
              <div className="text-center">
                <div className="text-3xl font-mono font-bold text-foreground">
                  {formatDuration(duration)}
                </div>
                {recordingState === 'recording' && (
                  <div className="flex items-center justify-center gap-2 text-sm text-primary mt-2">
                    <Activity className="w-4 h-4 animate-pulse" />
                    Recording in progress...
                  </div>
                )}
              </div>
            )}

            {/* Control Buttons */}
            <div className="flex gap-4">
              {recordingState === 'idle' && (
                <Button
                  size="lg"
                  data-testid="button-start-recording"
                  onClick={startRecording}
                  className="hover-elevate flex items-center gap-2"
                >
                  <Mic className="w-5 h-5" />
                  Start Recording
                </Button>
              )}

              {recordingState === 'recording' && (
                <Button
                  variant="destructive"
                  size="lg"
                  data-testid="button-stop-recording"
                  onClick={stopRecording}
                  className="hover-elevate flex items-center gap-2"
                >
                  <Square className="w-5 h-5" />
                  Stop Recording
                </Button>
              )}

              {recordingState === 'stopped' && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    data-testid="button-play-recording"
                    onClick={playAudio}
                    className="hover-elevate"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  
                  <Button
                    data-testid="button-analyze-recording"
                    onClick={analyzeAudio}
                    className="hover-elevate"
                  >
                    Analyze Audio
                  </Button>
                  
                  <Button
                    variant="outline"
                    data-testid="button-download-recording"
                    onClick={downloadAudio}
                    className="hover-elevate"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    data-testid="button-reset-recording"
                    onClick={resetRecording}
                    className="hover-elevate"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Analysis Progress */}
          {recordingState === 'analyzing' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-medium text-foreground mb-2">Analyzing Audio...</h3>
                <p className="text-sm text-foreground/60">
                  Our AI is examining the audio for signs of manipulation
                </p>
              </div>
              <Progress value={66} className="h-2" />
            </div>
          )}

          {/* Analysis Results */}
          {recordingState === 'complete' && analysisResult && (
            <Card className="bg-muted/30">
              <CardHeader>
                <CardTitle className="text-lg">Analysis Complete</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-foreground/60">Fraud Probability</p>
                    <p className="text-2xl font-bold text-foreground">
                      {analysisResult.fraudProbability.toFixed(1)}%
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-foreground/60">Risk Level</p>
                    <Badge 
                      variant={analysisResult.riskLevel === 'high' ? 'destructive' : 'secondary'}
                      className={analysisResult.riskLevel === 'low' ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}
                    >
                      {analysisResult.riskLevel.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div>
                    <p className="text-sm text-foreground/60">Confidence Score</p>
                    <p className="text-lg font-semibold text-foreground">
                      {analysisResult.confidence.toFixed(1)}%
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-foreground/60">Recording Duration</p>
                    <p className="text-lg font-semibold text-foreground">
                      {formatDuration(analysisResult.duration)}
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  data-testid="button-new-recording"
                  onClick={resetRecording}
                  className="w-full hover-elevate"
                >
                  Record New Audio
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Hidden Audio Element */}
          {audioUrl && (
            <audio
              ref={audioRef}
              src={audioUrl}
              onEnded={() => setIsPlaying(false)}
              style={{ display: 'none' }}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}