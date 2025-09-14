// src/components/Home.js

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

// Helper component for a simple loading spinner (no changes here)
const Spinner = () => (
  <svg
    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export default function Home() {
  const [inputType, setInputType] = useState("text");
  const [inputValue, setInputValue] = useState("");
  const [realtimeTranscript, setRealtimeTranscript] = useState("");
  const [outputText, setOutputText] = useState("");
  const [language, setLanguage] = useState("kn");
  const [recordingStatus, setRecordingStatus] = useState("inactive");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- NEW STATES FOR FILE UPLOADS ---
  const [audioFile, setAudioFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [isTranscribingFile, setIsTranscribingFile] = useState(false);
  // NEW: State for drag-and-drop visual feedback
  const [isDraggingOverAudio, setIsDraggingOverAudio] = useState(false);
  const [isDraggingOverVideo, setIsDraggingOverVideo] = useState(false);

  // --- REFS ---
  const recognitionRef = useRef(null);
  const videoRef = useRef(null);
  const webcamStreamRef = useRef(null);
  const audioPlayerRef = useRef(null);
  const videoPlayerRef = useRef(null);
  const audioInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // --- CORE TRANSLATION LOGIC (modified to send file transcription) ---
  const handleTranslate = async () => {
    setOutputText("");
    setError(null);
    setIsLoading(true);
    let textToTranslate = "";

    if (inputType === "text") {
      textToTranslate = inputValue;
    } else if (
      ["voice", "webcam", "audioUpload", "videoUpload"].includes(inputType)
    ) {
      textToTranslate = realtimeTranscript;
    }

    if (!textToTranslate.trim()) {
      setError("Please enter, record, or upload some content to translate.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToTranslate, target_lang: language }),
      });
      if (!response.ok)
        throw new Error((await response.json()).detail || "Server error");
      const data = await response.json();
      setOutputText(data.translation);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // --- RECORDING LOGIC (no changes) ---
  const startRecording = async (source) => {
    setRealtimeTranscript("");
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: source === "webcam",
        audio: true,
      });
      if (source === "webcam") {
        webcamStreamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError("Could not access microphone/webcam. Please check permissions.");
      return;
    }
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Your browser does not support Speech Recognition.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognitionRef.current = recognition;
    recognition.onstart = () => setRecordingStatus("recording");
    recognition.onend = () => stopRecording();
    recognition.onerror = (event) => {
      setError(`Speech recognition error: ${event.error}`);
      stopRecording();
    };
    recognition.onresult = (event) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        finalTranscript += event.results[i][0].transcript;
      }
      setRealtimeTranscript(finalTranscript);
    };
    recognition.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null;
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    if (webcamStreamRef.current) {
      webcamStreamRef.current.getTracks().forEach((track) => track.stop());
      webcamStreamRef.current = null;
    }
    setRecordingStatus("inactive");
  };

  // --- Handle file processing (called from regular upload and drag-and-drop) ---
  const processFile = async (file, type) => {
    if (!file) return;

    if (type === "audio") {
      setAudioFile(file);
    } else if (type === "video") {
      setVideoFile(file);
    }

    setError(null);
    setRealtimeTranscript("");
    setIsTranscribingFile(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:8000/stt", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setRealtimeTranscript(data.text);
    } catch (err) {
      setError("Transcription failed: " + err.message);
    } finally {
      setIsTranscribingFile(false);
    }

    if (type === "audio" && audioPlayerRef.current) {
      audioPlayerRef.current.src = URL.createObjectURL(file);
      audioPlayerRef.current.load();
    }
    if (type === "video" && videoPlayerRef.current) {
      videoPlayerRef.current.src = URL.createObjectURL(file);
      videoPlayerRef.current.load();
    }

    setInputType(type === "audio" ? "audioUpload" : "videoUpload");
  };

  // --- NEW: Handle regular file input change ---
  const handleFileInputChange = (event, type) => {
    const file = event.target.files[0];
    if (file) {
      processFile(file, type);
    }
  };

  // --- NEW: Drag and Drop Handlers ---
  const handleDragOver = (event, type) => {
    event.preventDefault(); // Essential to allow dropping
    if (type === "audio") setIsDraggingOverAudio(true);
    if (type === "video") setIsDraggingOverVideo(true);
  };

  const handleDragLeave = (event, type) => {
    event.preventDefault();
    if (type === "audio") setIsDraggingOverAudio(false);
    if (type === "video") setIsDraggingOverVideo(false);
  };

  const handleDrop = (event, type) => {
    event.preventDefault();
    if (type === "audio") setIsDraggingOverAudio(false);
    if (type === "video") setIsDraggingOverVideo(false);

    const files = event.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0], type);
    }
  };

  const handleInputTypeChange = (type) => {
    if (recordingStatus === "recording") stopRecording();
    setInputType(type);
    setInputValue("");
    setOutputText("");
    setRealtimeTranscript("");
    setError(null);
    setAudioFile(null);
    setVideoFile(null);
    setIsTranscribingFile(false);

    // Only trigger click if it's the *initial* interaction to open file dialog
    // We don't want to open it if the user just clicked the tab without intent to upload
    // For drag-and-drop, the file is handled directly.
    // If you want a button click to always open the file dialog, you can uncomment these.
    // if (type === "audioUpload" && audioInputRef.current) {
    //   audioInputRef.current.click();
    // } else if (type === "videoUpload" && videoInputRef.current) {
    //   videoInputRef.current.click();
    // }
  };

  // --- NEW: Text-to-Speech function for translated output ---
  const languageMap = {
    kn: "kn-IN", // Kannada
    te: "te-IN", // Telugu
    ta: "ta-IN", // Tamil
    ml: "ml-IN", // Malayalam
    hi: "hi-IN", // Hindi
  };

  const speakTranslatedText = async () => {
    if (!outputText) return setError("No translated text to speak.");

    try {
      const lang = languageMap[language] || "en-US";

      const response = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=AIzaSyCYDyAB0onZEraBKM7hc4ujQ73NYXMlGwY`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: { text: outputText },
            voice: { languageCode: lang, ssmlGender: "NEUTRAL" },
            audioConfig: { audioEncoding: "MP3" },
          }),
        }
      );

      const data = await response.json();

      if (data.audioContent) {
        // Convert base64 audio to playable source
        const audioSrc = "data:audio/mp3;base64," + data.audioContent;
        const audio = new Audio(audioSrc);
        audio.play();
      } else {
        throw new Error("No audio returned. " + JSON.stringify(data));
      }
    } catch (err) {
      console.error("TTS error:", err);
      setError("Text-to-Speech failed: " + err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center p-4 md:p-8 w-full min-h-screen bg-gray-50"
    >
      <motion.h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        Multilingual AI Translator 🌐
      </motion.h1>
      <motion.p className="text-gray-600 mb-8 text-center max-w-xl">
        Translate from <b>English</b> using text, voice, webcam, or uploaded
        audio/video.
      </motion.p>

      <motion.div className="flex flex-wrap justify-center gap-3 mb-6">
        {["text", "voice", "webcam", "audioUpload"].map((type) => (
          <motion.button
            key={type}
            onClick={() => handleInputTypeChange(type)}
            className={`px-4 py-2 rounded-lg font-medium shadow-sm transition-colors ${
              inputType === type
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {type
              .replace("Upload", " Upload")
              .replace("webcam", "Webcam")
              .charAt(0)
              .toUpperCase() + type.slice(1).replace("Upload", " Upload")}
          </motion.button>
        ))}
      </motion.div>

      {/* Hidden file input elements (now called by button or drag-and-drop) */}
      <input
        type="file"
        ref={audioInputRef}
        accept="audio/*"
        onChange={(e) => handleFileInputChange(e, "audio")}
        style={{ display: "none" }}
      />
      <input
        type="file"
        ref={videoInputRef}
        accept="video/*"
        onChange={(e) => handleFileInputChange(e, "video")}
        style={{ display: "none" }}
      />

      {/* ✅ --- SIDE-BY-SIDE LAYOUT CONTAINER --- ✅ */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* --- LEFT PANEL: INPUT --- */}
        <motion.div className="flex flex-col bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
            Input (English)
          </h2>
          <div className="flex-grow flex flex-col justify-center items-center">
            {inputType === "text" && (
              <motion.textarea
                placeholder="Enter English text..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full h-full p-3 border rounded-lg shadow-inner"
                rows="10"
              />
            )}
            {inputType === "voice" && (
              <motion.div className="flex flex-col items-center gap-4 w-full h-full">
                <button
                  onClick={() =>
                    recordingStatus === "inactive"
                      ? startRecording("voice")
                      : stopRecording()
                  }
                  className={`px-6 py-3 text-white rounded-lg shadow-lg text-lg ${
                    recordingStatus === "recording"
                      ? "bg-red-600 animate-pulse"
                      : "bg-green-600"
                  }`}
                >
                  {recordingStatus === "recording"
                    ? "⏹ Stop Recording"
                    : "🎤 Start Recording"}
                </button>
                <textarea
                  placeholder="Live transcription will appear here..."
                  value={realtimeTranscript}
                  onChange={(e) => setRealtimeTranscript(e.target.value)}
                  className="w-full flex-grow p-3 border rounded-lg bg-gray-100"
                  rows="8"
                />
              </motion.div>
            )}
            {inputType === "webcam" && (
              <motion.div className="flex flex-col items-center gap-4 w-full h-full">
                <div className="relative w-full border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-auto aspect-video"
                  />
                  {recordingStatus === "recording" && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs rounded-md animate-pulse">
                      ● REC AUDIO
                    </div>
                  )}
                </div>
                <button
                  onClick={() =>
                    recordingStatus === "inactive"
                      ? startRecording("webcam")
                      : stopRecording()
                  }
                  className={`w-full px-6 py-3 text-white rounded-lg shadow-lg text-lg ${
                    recordingStatus === "recording"
                      ? "bg-red-600"
                      : "bg-purple-600"
                  }`}
                >
                  {recordingStatus === "recording"
                    ? "⏹ Stop Recording"
                    : "🎥 Start Webcam"}
                </button>
                <textarea
                  placeholder="Live transcription from webcam..."
                  value={realtimeTranscript}
                  onChange={(e) => setRealtimeTranscript(e.target.value)}
                  className="w-full p-3 border rounded-lg bg-gray-100"
                  rows="3"
                />
              </motion.div>
            )}

            {/* NEW: Audio Upload Input Type with Drag and Drop */}
            {inputType === "audioUpload" && (
              <motion.div
                className={`flex flex-col items-center gap-4 w-full h-full p-4 border-2 border-dashed rounded-lg transition-colors ${
                  isDraggingOverAudio
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 bg-gray-50"
                }`}
                onDragOver={(e) => handleDragOver(e, "audio")}
                onDragLeave={(e) => handleDragLeave(e, "audio")}
                onDrop={(e) => handleDrop(e, "audio")}
              >
                <p className="text-gray-600 text-center">
                  Drag & Drop your audio file here, or click to upload.
                </p>
                {audioFile && (
                  <div className="w-full flex flex-col items-center gap-2">
                    <p className="font-medium">
                      Selected File: {audioFile.name}
                    </p>
                    <audio ref={audioPlayerRef} controls className="w-full" />
                  </div>
                )}
                <button
                  onClick={() => audioInputRef.current.click()}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg text-lg cursor-pointer"
                >
                  ⬆️ Upload Audio
                </button>
                {isTranscribingFile && (
                  <div className="flex items-center text-indigo-600">
                    <Spinner />
                    <span className="ml-2">Transcribing audio...</span>
                  </div>
                )}
                <textarea
                  placeholder="Transcription from audio file will appear here..."
                  value={realtimeTranscript}
                  readOnly
                  className="w-full flex-grow p-3 border rounded-lg bg-gray-100"
                  rows="6"
                />
              </motion.div>
            )}

            {/* NEW: Video Upload Input Type with Drag and Drop */}
            {/* {inputType === "videoUpload" && (
              <motion.div
                className={`flex flex-col items-center gap-4 w-full h-full p-4 border-2 border-dashed rounded-lg transition-colors ${
                  isDraggingOverVideo
                    ? "border-teal-500 bg-teal-50"
                    : "border-gray-300 bg-gray-50"
                }`}
                onDragOver={(e) => handleDragOver(e, "video")}
                onDragLeave={(e) => handleDragLeave(e, "video")}
                onDrop={(e) => handleDrop(e, "video")}
              >
                <p className="text-gray-600 text-center">
                  Drag & Drop your video file here, or click to upload.
                </p>
                {videoFile && (
                  <div className="w-full flex flex-col items-center gap-2">
                    <p className="font-medium">
                      Selected File: {videoFile.name}
                    </p>
                    <video
                      ref={videoPlayerRef}
                      controls
                      className="w-full h-auto aspect-video rounded-lg"
                    />
                  </div>
                )}
                <button
                  onClick={() => videoInputRef.current.click()}
                  className="px-6 py-3 bg-teal-600 text-white rounded-lg shadow-lg text-lg"
                >
                  ⬆️ Upload Video
                </button>
                {isTranscribingFile && (
                  <div className="flex items-center text-indigo-600">
                    <Spinner />
                    <span className="ml-2">Transcribing video...</span>
                  </div>
                )}
                <textarea
                  placeholder="Transcription from video file will appear here..."
                  value={realtimeTranscript}
                  readOnly
                  className="w-full flex-grow p-3 border rounded-lg bg-gray-100"
                  rows="6"
                />
              </motion.div>
            )} */}
          </div>
        </motion.div>

        {/* --- RIGHT PANEL: OUTPUT --- */}
        <motion.div className="flex flex-col bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
            Output (Translation)
          </h2>
          <div className="flex-grow w-full h-full p-3 border rounded-lg bg-gray-50 shadow-inner flex flex-col justify-between">
            {outputText ? (
              <p className="text-gray-700 text-lg whitespace-pre-wrap">
                {outputText}
              </p>
            ) : (
              <p className="text-gray-400 italic">
                Translation will appear here...
              </p>
            )}
            {/* NEW: Speak Translation Button */}
            {outputText && (
              <motion.button
                onClick={speakTranslatedText}
                className="mt-4 px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg text-lg flex items-center justify-center self-end"
              >
                🔊 Speak Translation
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>

      {/* --- CONTROLS SECTION (CENTERED) --- */}
      <div className="flex flex-col items-center gap-4 w-full max-w-2xl">
        <div className="flex items-center gap-3">
          <label className="font-medium text-lg">Translate to:</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="border rounded-lg p-2 shadow-sm"
          >
            <option value="kn">Kannada</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
            <option value="ml">Malayalam</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        <motion.button
          onClick={handleTranslate}
          disabled={isLoading || isTranscribingFile} // Disable if transcribing file
          className="w-full md:w-auto px-12 py-4 bg-indigo-600 text-white text-lg font-bold rounded-lg shadow-lg flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <Spinner /> <span className="ml-2">Translating...</span>
            </>
          ) : (
            "🚀 Translate"
          )}
        </motion.button>

        {error && (
          <motion.div className="mt-4 text-red-600 bg-red-100 p-3 rounded-lg w-full text-center">
            {error}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
