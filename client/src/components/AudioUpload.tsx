import { useState, useCallback, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import wsManager from "@/lib/websocket";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileAudio, 
  AlertCircle, 
  CheckCircle, 
  X,
  Play,
  Pause 
} from "lucide-react";

interface AudioFile {
  file: File;
  id: string;
  status: 'uploading' | 'analyzing' | 'complete' | 'error';
  progress: number;
  sessionId?: string;
  result?: {
    fraudProbability: number;
    confidence: number;
    riskLevel: 'low' | 'medium' | 'high';
  };
}

export default function AudioUpload() {
  const [files, setFiles] = useState<AudioFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  useEffect(() => {
    // Subscribe to WebSocket analysis updates
    const unsubscribeComplete = wsManager.on('analysis_complete', (data) => {
      setFiles(prev => prev.map(f => 
        f.sessionId === data.sessionId ? {
          ...f, 
          status: 'complete', 
          result: data.result
        } : f
      ));
      setIsAnalyzing(false);
    });
    
    const unsubscribeError = wsManager.on('analysis_error', (data) => {
      setFiles(prev => prev.map(f => 
        f.sessionId === data.sessionId ? {
          ...f, 
          status: 'error'
        } : f
      ));
      setIsAnalyzing(false);
    });
    
    return () => {
      unsubscribeComplete();
      unsubscribeError();
    };
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const handleFiles = (fileList: File[]) => {
    const audioFiles = fileList.filter(file => 
      file.type.startsWith('audio/') || 
      ['.mp3', '.wav', '.m4a', '.ogg'].some(ext => file.name.toLowerCase().endsWith(ext))
    );

    if (audioFiles.length === 0) {
      console.log('No valid audio files selected');
      return;
    }

    const newFiles: AudioFile[] = audioFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: 'uploading',
      progress: 0
    }));

    setFiles(prev => [...prev, ...newFiles]);
    
    // Upload files to backend
    newFiles.forEach(audioFile => {
      uploadFile(audioFile);
    });
  };

  const uploadFile = async (audioFile: AudioFile) => {
    setIsAnalyzing(true);
    
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('audio', audioFile.file);
      
      // Update progress to show uploading
      setFiles(prev => prev.map(f => 
        f.id === audioFile.id ? { ...f, progress: 0, status: 'uploading' } : f
      ));
      
      // Upload file to backend
      const response = await fetch('/api/upload-audio', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }
      
      const { sessionId } = await response.json();
      
      // Update file with session ID and set to analyzing
      setFiles(prev => prev.map(f => 
        f.id === audioFile.id ? { ...f, progress: 100, status: 'analyzing', sessionId } : f
      ));
      
      // Subscribe to WebSocket updates for this session
      wsManager.subscribe(sessionId);
      
    } catch (error) {
      console.error('Upload failed:', error);
      setFiles(prev => prev.map(f => 
        f.id === audioFile.id ? { ...f, status: 'error' } : f
      ));
      setIsAnalyzing(false);
    }
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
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
    <section id="upload" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="outline" className="text-primary border-primary">
            Audio Analysis
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Upload & Analyze Audio Files
          </h2>
          <p className="text-xl text-foreground/70">
            Upload your audio files for instant fraud detection analysis
          </p>
        </div>

        {/* Upload Zone */}
        <Card className="mb-8">
          <CardContent className="p-0">
            <div
              className={`relative border-2 border-dashed rounded-lg transition-colors ${
                dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/30'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="p-12 text-center space-y-6">
                <div className="flex justify-center">
                  <Upload className={`w-16 h-16 ${dragActive ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    Drop audio files here
                  </h3>
                  <p className="text-foreground/60">
                    Or click to browse and select files
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 text-sm text-foreground/50">
                  <span>Supports:</span>
                  <Badge variant="outline" className="text-xs">MP3</Badge>
                  <Badge variant="outline" className="text-xs">WAV</Badge>
                  <Badge variant="outline" className="text-xs">M4A</Badge>
                  <Badge variant="outline" className="text-xs">OGG</Badge>
                </div>

                <Button
                  data-testid="button-upload-files"
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.multiple = true;
                    input.accept = 'audio/*,.mp3,.wav,.m4a,.ogg';
                    input.onchange = (e) => {
                      const target = e.target as HTMLInputElement;
                      if (target.files) {
                        handleFiles(Array.from(target.files));
                      }
                    };
                    input.click();
                  }}
                  className="hover-elevate"
                >
                  Choose Files
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* File List */}
        {files.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileAudio className="w-5 h-5" />
                Uploaded Files ({files.length})
              </CardTitle>
              <CardDescription>
                Analysis results and progress for uploaded audio files
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {files.map((audioFile) => (
                <div key={audioFile.id} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <FileAudio className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">{audioFile.file.name}</p>
                        <p className="text-sm text-foreground/60">
                          {(audioFile.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {audioFile.status === 'complete' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                      {audioFile.status === 'error' && (
                        <AlertCircle className="w-5 h-5 text-destructive" />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        data-testid={`button-remove-file-${audioFile.id}`}
                        onClick={() => removeFile(audioFile.id)}
                        className="hover-elevate"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {audioFile.status !== 'complete' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/70">
                          {audioFile.status === 'uploading' ? 'Uploading...' : 'Analyzing...'}
                        </span>
                        <span className="text-foreground/70">
                          {audioFile.status === 'uploading' ? `${audioFile.progress}%` : 'Processing...'}
                        </span>
                      </div>
                      <Progress 
                        value={audioFile.status === 'uploading' ? audioFile.progress : 50} 
                        className="h-2"
                      />
                    </div>
                  )}

                  {/* Results */}
                  {audioFile.status === 'complete' && audioFile.result && (
                    <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                      <h4 className="font-medium text-foreground">Analysis Results</h4>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-foreground/60">Fraud Probability</p>
                          <p className="text-lg font-semibold text-foreground">
                            {audioFile.result.fraudProbability.toFixed(1)}%
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-foreground/60">Confidence</p>
                          <p className="text-lg font-semibold text-foreground">
                            {audioFile.result.confidence.toFixed(1)}%
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-foreground/60">Risk Level</p>
                          <Badge 
                            variant={audioFile.result.riskLevel === 'high' ? 'destructive' : 'secondary'}
                            className={audioFile.result.riskLevel === 'low' ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}
                          >
                            {audioFile.result.riskLevel.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}