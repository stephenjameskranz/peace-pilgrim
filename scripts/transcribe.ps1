# Transcribe one recording: fetch audio with yt-dlp, convert to 16 kHz mono WAV with ffmpeg,
# then run whisper.cpp. Raw output goes to transcripts\raw\<slug>.txt / .srt (private, gitignored).
#   .\scripts\transcribe.ps1 -Url <page url> -Slug <short-name> [-Model small.en]
param(
  [Parameter(Mandatory)] [string]$Url,
  [Parameter(Mandatory)] [string]$Slug,
  [string]$Model = 'small.en',
  [string]$Prompt = 'Peace Pilgrim. Mildred Norman. Cologne, New Jersey. Friends of Peace Pilgrim. Steps toward inner peace.'
)
$root  = Split-Path $PSScriptRoot -Parent
# audio and tools are large, so they live outside Documents (which Google Drive backs up)
$media = "$env:USERPROFILE\Peace Pilgrim Media"
$tools = "$media\tools"
$audio = "$media\audio"; $raw = "$root\transcripts\raw"
New-Item -ItemType Directory -Force $audio, $raw | Out-Null
$ytdlp   = "$tools\yt-dlp.exe"
$ffmpeg  = (Get-ChildItem "$tools\ffmpeg" -Recurse -Filter ffmpeg.exe | Select-Object -First 1).FullName
$whisper = (Get-ChildItem "$tools\whisper" -Recurse -Filter whisper-cli.exe | Select-Object -First 1).FullName
$modelFile = "$tools\ggml-$Model.bin"

$wav = "$audio\$Slug.wav"
if (-not (Test-Path $wav)) {
  $src = Get-ChildItem $audio -Filter "$Slug.src.*" -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $src) {
    & $ytdlp --no-playlist --quiet --no-warnings --js-runtimes node -f 'bestaudio/best' -o "$audio\$Slug.src.%(ext)s" $Url
    $src = Get-ChildItem $audio -Filter "$Slug.src.*" | Select-Object -First 1
  }
  if (-not $src) { throw "Download failed: $Url" }
  & $ffmpeg -hide_banner -loglevel error -y -i $src.FullName -ar 16000 -ac 1 -c:a pcm_s16le $wav
}
$sw = [Diagnostics.Stopwatch]::StartNew()
& $whisper -m $modelFile -f $wav -t 8 -l en --prompt $Prompt -otxt -osrt -of "$raw\$Slug" -np
"$Slug done in $([math]::Round($sw.Elapsed.TotalMinutes,1)) min"
