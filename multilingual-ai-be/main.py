# main.py
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from translator import translate_text  # existing translation module

import torch
import torchaudio
import io
from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
from moviepy import AudioFileClip

# ------------------------
# Setup
# ------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------
# Models
# ------------------------
class TranslationRequest(BaseModel):
    text: str
    target_lang: str  # e.g., "kn", "te", "ta", "ml", "hi"

# ------------------------
# Load Wav2Vec2 English model
# ------------------------
processor = Wav2Vec2Processor.from_pretrained("facebook/wav2vec2-large-960h")
model = Wav2Vec2ForCTC.from_pretrained("facebook/wav2vec2-large-960h")

# ------------------------
# Routes
# ------------------------
@app.get("/")
def home():
    return {"message": "✅ NLLB Translation + English STT API is running"}

@app.post("/translate")
def handle_translation(req: TranslationRequest):
    try:
        translated_output = translate_text(req.text, req.target_lang)
        return {"input": req.text, "translation": translated_output}
    except ValueError as e:
        return {"error": str(e)}

@app.post("/stt")
async def speech_to_text(file: UploadFile = File(...)):
    """
    Accepts audio or video file, returns English transcription
    """
    try:
        audio_bytes = await file.read()

        # If video, extract audio using moviepy
        if file.content_type.startswith("video/"):
            video_clip = AudioFileClip(io.BytesIO(audio_bytes))
            audio_clip = io.BytesIO()
            video_clip.audio.write_audiofile(audio_clip, codec="pcm_s16le")
            audio_clip.seek(0)
            waveform, sample_rate = torchaudio.load(audio_clip)
        else:
            # Audio file
            waveform, sample_rate = torchaudio.load(io.BytesIO(audio_bytes))

        # Resample to 16kHz if needed
        if sample_rate != 16000:
            resampler = torchaudio.transforms.Resample(orig_freq=sample_rate, new_freq=16000)
            waveform = resampler(waveform)

        # Convert to mono
        if waveform.shape[0] > 1:
            waveform = torch.mean(waveform, dim=0, keepdim=True)

        # Run Wav2Vec2
        input_values = processor(waveform.squeeze().numpy(), return_tensors="pt", sampling_rate=16000).input_values
        with torch.no_grad():
            logits = model(input_values).logits
        predicted_ids = torch.argmax(logits, dim=-1)
        transcription = processor.decode(predicted_ids[0])

        return {"text": transcription}

    except Exception as e:
        return {"error": str(e)}
