import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { storage } from "./storage";
import { insertAnalysisSessionSchema, updateAnalysisResultSchema } from "@shared/schema";
import { z } from "zod";

// Validation schema for recording analysis
const analyzeRecordingSchema = z.object({
  audioData: z.string().min(1, "Audio data is required"),
  filename: z.string().optional(),
  duration: z.number().optional().nullable(),
});

// Validation schema for query params
const historyQuerySchema = z.object({
  limit: z.coerce.number().min(1).max(100).default(20),
});

// Configure multer for audio file uploads
const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    // Accept audio files only
    if (file.mimetype.startsWith('audio/') || 
        ['.mp3', '.wav', '.m4a', '.ogg'].some(ext => file.originalname.toLowerCase().endsWith(ext))) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  }
});

// Helper function to safely clean up temporary files
async function cleanupTempFile(filePath: string): Promise<void> {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    console.warn(`Failed to cleanup temp file: ${filePath}`, error);
  }
}

// Interface for fraud detection service - replace with actual implementation
class FraudDetectionService {
  async analyzeAudio(filePath: string, filename: string): Promise<{
    fraudProbability: number;
    confidence: number;
    riskLevel: 'low' | 'medium' | 'high';
    analysisDetails: any;
  }> {
    // TODO: Replace this with actual API call to your existing trained backend
    // Example integration patterns:
    // 1. HTTP API call: const response = await fetch(`${MODEL_API_URL}/analyze`, { ... })
    // 2. gRPC call: const result = await grpcClient.analyzeAudio({ filePath })
    // 3. CLI execution: const result = await exec(`python analyze.py "${filePath}"`)
    
    console.log(`Analyzing audio file: ${filename} at path: ${filePath}`);
    
    try {
      // Simulate processing time (remove in real implementation)
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
      
      // Mock analysis results - replace with actual API call to your trained model
      const fraudProbability = Math.random() * 100;
      const confidence = 85 + Math.random() * 15;
      const riskLevel: 'low' | 'medium' | 'high' = 
        fraudProbability > 70 ? 'high' : 
        fraudProbability > 40 ? 'medium' : 'low';
      
      const analysisDetails = {
        spectralAnalysis: {
          frequencyAnomalies: Math.random() > 0.7,
          harmonicDistortion: Math.random() * 0.1,
        },
        voiceCharacteristics: {
          pitchVariability: Math.random() * 100,
          speechRate: 120 + Math.random() * 60,
          pausePatterns: Math.random() > 0.5 ? 'irregular' : 'natural',
        },
        detectionFlags: {
          deepfakeMarkers: fraudProbability > 60,
          voiceSynthesis: fraudProbability > 50,
          audioSplicing: fraudProbability > 70,
        },
        modelVersion: "1.0.0",
        processingTime: Math.round(1000 + Math.random() * 2000),
      };

      return {
        fraudProbability,
        confidence,
        riskLevel,
        analysisDetails
      };
    } catch (error) {
      console.error(`Fraud detection API failed for ${filename}:`, error);
      throw new Error(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

const fraudDetectionService = new FraudDetectionService();

// WebSocket connection manager
class WebSocketManager {
  private connections = new Set<WebSocket>();
  private sessionSubscriptions = new Map<string, Set<WebSocket>>();

  addConnection(ws: WebSocket) {
    this.connections.add(ws);
    ws.on('close', () => {
      this.connections.delete(ws);
      // Clean up session subscriptions
      this.sessionSubscriptions.forEach((sockets, sessionId) => {
        sockets.delete(ws);
        if (sockets.size === 0) {
          this.sessionSubscriptions.delete(sessionId);
        }
      });
    });
  }

  subscribeToSession(ws: WebSocket, sessionId: string) {
    if (!this.sessionSubscriptions.has(sessionId)) {
      this.sessionSubscriptions.set(sessionId, new Set());
    }
    this.sessionSubscriptions.get(sessionId)!.add(ws);
  }

  broadcastToSession(sessionId: string, message: any) {
    const data = JSON.stringify(message);
    const subscribedSockets = this.sessionSubscriptions.get(sessionId);
    if (subscribedSockets) {
      subscribedSockets.forEach(ws => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(data);
        }
      });
    }
  }

  broadcast(message: any) {
    const data = JSON.stringify(message);
    this.connections.forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(data);
      }
    });
  }

  sendToConnection(ws: WebSocket, message: any) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }
}

const wsManager = new WebSocketManager();

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload audio file for analysis
  app.post('/api/upload-audio', upload.single('audio'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No audio file provided' });
      }

      const { originalname, size, mimetype, path: filePath } = req.file;
      
      // Create analysis session
      const session = await storage.createAnalysisSession({
        filename: originalname,
        fileSize: size,
        mimeType: mimetype,
        duration: null, // Will be filled by analysis if available
      });

      res.json({ 
        sessionId: session.id,
        message: 'File uploaded successfully, analysis started'
      });

      // Start analysis in background
      (async () => {
        try {
          await storage.updateAnalysisStatus(session.id, 'processing');
          
          const result = await fraudDetectionService.analyzeAudio(filePath, originalname);
          
          await storage.updateAnalysisResult(session.id, {
            fraudProbability: result.fraudProbability,
            confidence: result.confidence,
            riskLevel: result.riskLevel,
            analysisDetails: result.analysisDetails,
          });
          
          await storage.markAnalysisComplete(session.id);
          console.log(`Analysis completed for session ${session.id}`);
          
          // Broadcast update to subscribed WebSocket clients
          wsManager.broadcastToSession(session.id, {
            type: 'analysis_complete',
            sessionId: session.id,
            result: {
              fraudProbability: result.fraudProbability,
              confidence: result.confidence,
              riskLevel: result.riskLevel,
            }
          });
        } catch (error) {
          console.error(`Analysis failed for session ${session.id}:`, error);
          await storage.updateAnalysisError(
            session.id, 
            error instanceof Error ? error.message : 'Analysis failed'
          );
          
          // Broadcast error to subscribed WebSocket clients
          wsManager.broadcastToSession(session.id, {
            type: 'analysis_error',
            sessionId: session.id,
            error: error instanceof Error ? error.message : 'Analysis failed'
          });
        } finally {
          // Always cleanup temp file
          await cleanupTempFile(filePath);
        }
      })();

    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: 'Upload failed' });
    }
  });

  // Get analysis session status and results
  app.get('/api/analysis/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getAnalysisSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ error: 'Session not found' });
      }

      res.json(session);
    } catch (error) {
      console.error('Get analysis error:', error);
      res.status(500).json({ error: 'Failed to get analysis' });
    }
  });

  // Get recent analysis sessions
  app.get('/api/analysis-history', async (req, res) => {
    try {
      const queryResult = historyQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({ error: 'Invalid query parameters', details: queryResult.error.issues });
      }
      
      const { limit } = queryResult.data;
      const sessions = await storage.getAnalysisSessions(limit);
      res.json(sessions);
    } catch (error) {
      console.error('Get history error:', error);
      res.status(500).json({ error: 'Failed to get analysis history' });
    }
  });

  // Submit audio data from live recording (base64 encoded)
  app.post('/api/analyze-recording', async (req, res) => {
    let tempPath: string | null = null;
    
    try {
      // Validate request body
      const bodyResult = analyzeRecordingSchema.safeParse(req.body);
      if (!bodyResult.success) {
        return res.status(400).json({ error: 'Invalid request body', details: bodyResult.error.issues });
      }
      
      const { audioData, filename, duration } = bodyResult.data;

      // Decode base64 audio data
      const buffer = Buffer.from(audioData.split(',')[1], 'base64');
      tempPath = path.join('uploads', `recording-${Date.now()}-${Math.random().toString(36)}.wav`);
      
      // Ensure uploads directory exists
      await fs.mkdir('uploads', { recursive: true });
      await fs.writeFile(tempPath, buffer);

      // Create analysis session
      const session = await storage.createAnalysisSession({
        filename: filename || 'recorded-audio.wav',
        fileSize: buffer.length,
        mimeType: 'audio/wav',
        duration: duration ?? null,
      });

      res.json({ 
        sessionId: session.id,
        message: 'Recording received, analysis started'
      });

      // Start analysis in background
      (async () => {
        try {
          await storage.updateAnalysisStatus(session.id, 'processing');
          
          const result = await fraudDetectionService.analyzeAudio(tempPath!, session.filename);
          
          await storage.updateAnalysisResult(session.id, {
            fraudProbability: result.fraudProbability,
            confidence: result.confidence,
            riskLevel: result.riskLevel,
            analysisDetails: result.analysisDetails,
          });
          
          await storage.markAnalysisComplete(session.id);
          console.log(`Recording analysis completed for session ${session.id}`);
          
          // Broadcast update to subscribed WebSocket clients
          wsManager.broadcastToSession(session.id, {
            type: 'analysis_complete',
            sessionId: session.id,
            result: {
              fraudProbability: result.fraudProbability,
              confidence: result.confidence,
              riskLevel: result.riskLevel,
            }
          });
        } catch (error) {
          console.error(`Recording analysis failed for session ${session.id}:`, error);
          await storage.updateAnalysisError(
            session.id, 
            error instanceof Error ? error.message : 'Analysis failed'
          );
          
          // Broadcast error to subscribed WebSocket clients
          wsManager.broadcastToSession(session.id, {
            type: 'analysis_error',
            sessionId: session.id,
            error: error instanceof Error ? error.message : 'Analysis failed'
          });
        } finally {
          // Always cleanup temp file
          if (tempPath) {
            await cleanupTempFile(tempPath);
          }
        }
      })();

    } catch (error) {
      console.error('Recording analysis error:', error);
      
      // Cleanup temp file if created
      if (tempPath) {
        await cleanupTempFile(tempPath);
      }
      
      res.status(500).json({ error: 'Recording analysis failed' });
    }
  });

  const httpServer = createServer(app);

  // Set up WebSocket server
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');
    wsManager.addConnection(ws);
    
    // Send welcome message
    wsManager.sendToConnection(ws, {
      type: 'connection_established',
      message: 'Connected to SecureX Analysis Service'
    });
    
    ws.on('message', (data) => {
      try {
        const message = JSON.parse(data.toString());
        console.log('WebSocket message received:', message);
        
        // Handle different message types
        switch (message.type) {
          case 'ping':
            wsManager.sendToConnection(ws, { type: 'pong' });
            break;
          case 'subscribe_session':
            if (message.sessionId) {
              wsManager.subscribeToSession(ws, message.sessionId);
              wsManager.sendToConnection(ws, { 
                type: 'subscribed', 
                sessionId: message.sessionId 
              });
            }
            break;
          default:
            console.log('Unknown WebSocket message type:', message.type);
        }
      } catch (error) {
        console.error('WebSocket message parsing error:', error);
      }
    });
    
    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
    
    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  return httpServer;
}
