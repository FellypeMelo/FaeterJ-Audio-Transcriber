import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Mic, Square, Pause, Play } from "lucide-react-native";
import { useAudioStore } from "../store/useAudioStore";
import { ExpoAudioService } from "../../infrastructure/ExpoAudioService";
import { useSettingsStore } from "../store/useSettingsStore";

const audioService = new ExpoAudioService();

export function RecordingScreen() {
  const [seconds, setSeconds] = useState(0);
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);
  
  const { isRecording, isPaused, isUploading, setRecordingState, uploadAudio } = useAudioStore();
  const { settings } = useSettingsStore();

  useEffect(() => {
    return () => {
      if (timer) clearInterval(timer);
      audioService.dispose();
    };
  }, []);

  const handleStart = async () => {
    try {
      await audioService.startRecording();
      setRecordingState(true, false);
      setSeconds(0);
      const newTimer = setInterval(() => setSeconds(s => s + 1), 1000);
      setTimer(newTimer);
    } catch (e) {
      alert("Failed to start recording");
    }
  };

  const handlePauseResume = async () => {
    if (isPaused) {
      await audioService.resumeRecording();
      setRecordingState(true, false);
      const newTimer = setInterval(() => setSeconds(s => s + 1), 1000);
      setTimer(newTimer);
    } else {
      await audioService.pauseRecording();
      setRecordingState(true, true);
      if (timer) clearInterval(timer);
    }
  };

  const handleStop = async () => {
    if (timer) clearInterval(timer);
    
    const result = await audioService.stopRecording();
    setRecordingState(false, false);
    
    if (result && settings?.autoUpload) {
      await uploadAudio(result.filePath, result.durationSeconds, 5);
      alert("Uploaded successfully");
    }
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const s = (totalSeconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <View style={styles.container}>
      <View style={[styles.visualizer, isRecording && !isPaused ? styles.recordingActive : null]}>
        {/* @ts-ignore */}
        <Mic size={64} color={(isRecording ? "red" : "gray") as any} />
      </View>
      <Text style={styles.timer}>{formatTime(seconds)}</Text>
      {isPaused && <Text style={styles.pausedText}>PAUSED</Text>}
      {isUploading && <Text style={styles.uploadingText}>Uploading audio...</Text>}
      
      <View style={styles.controls}>
        {isRecording && (
          <TouchableOpacity style={styles.secondaryBtn} onPress={handlePauseResume}>
            {/* @ts-ignore */}
            {isPaused ? <Play color={"white" as any} /> : <Pause color={"white" as any} />}
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[styles.primaryBtn, isRecording ? styles.stopBtn : styles.recordBtn]} 
          onPress={isRecording ? handleStop : handleStart}
        >
          {/* @ts-ignore */}
          {isRecording ? <Square color={"white" as any} size={32} /> : <Mic color={"white" as any} size={32} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  visualizer: {
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: "#f0f0f0",
    justifyContent: "center", alignItems: "center",
    marginBottom: 40
  },
  recordingActive: { backgroundColor: "#ffebee" },
  timer: { fontSize: 48, fontWeight: "bold", marginBottom: 10 },
  pausedText: { fontSize: 18, color: "orange", marginBottom: 10 },
  uploadingText: { fontSize: 16, color: "blue", marginBottom: 10 },
  controls: { flexDirection: "row", alignItems: "center", marginTop: 20 },
  primaryBtn: { width: 80, height: 80, borderRadius: 40, justifyContent: "center", alignItems: "center" },
  recordBtn: { backgroundColor: "blue" },
  stopBtn: { backgroundColor: "red" },
  secondaryBtn: { width: 60, height: 60, borderRadius: 30, backgroundColor: "orange", justifyContent: "center", alignItems: "center", marginRight: 20 }
});