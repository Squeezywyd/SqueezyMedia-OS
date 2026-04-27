export type Platform = 'YouTube' | 'Instagram Reel' | 'Client Delivery' | 'Commercial' | 'Short Film';

export interface ExportSpec {
  platform: Platform;
  codec: string;
  resolution: string;
  bitrate: string;
  frameRate: string;
  colorSpace: string;
  audioSpec: string;
  aspectRatio: string;
  container: string;
  notes: string;
}

export const exportSpecs: Record<Platform, ExportSpec> = {
  'YouTube': {
    platform: 'YouTube',
    codec: 'H.264 or H.265 (HEVC)',
    resolution: '3840×2160 (4K) / 1920×1080 (HD)',
    bitrate: '68 Mbps (4K) / 16 Mbps (1080p)',
    frameRate: '23.976 / 24 / 29.97 / 60 fps',
    colorSpace: 'Rec.709 (sRGB)',
    audioSpec: 'AAC 320kbps, 48kHz, Stereo',
    aspectRatio: '16:9',
    container: 'MP4 (.mp4)',
    notes: 'Upload highest quality possible — YouTube recompresses. 4K even if final content is HD improves quality after compression.',
  },
  'Instagram Reel': {
    platform: 'Instagram Reel',
    codec: 'H.264',
    resolution: '1080×1920 (portrait) / 1080×1080 (square)',
    bitrate: '3.5 Mbps max',
    frameRate: '30 fps (29.97)',
    colorSpace: 'sRGB',
    audioSpec: 'AAC 128kbps, 48kHz, Stereo',
    aspectRatio: '9:16 (recommended)',
    container: 'MP4 (.mp4)',
    notes: 'Instagram aggressively recompresses. Always export at exactly 1080p. Under 90 seconds for Reels. Hook viewer in first 2 seconds.',
  },
  'Client Delivery': {
    platform: 'Client Delivery',
    codec: 'Apple ProRes 422 HQ or DNxHR HQ',
    resolution: 'Native resolution (match camera)',
    bitrate: '~220 Mbps (ProRes 422 HQ at 1080p)',
    frameRate: 'Match original capture frame rate',
    colorSpace: 'Rec.709 or log (per client request)',
    audioSpec: 'PCM/WAV 48kHz, 24-bit, Stereo or 5.1',
    aspectRatio: 'Match original / per brief',
    container: 'MOV (.mov) or MXF (.mxf)',
    notes: 'Always include both a broadcast master (ProRes) and a compressed H.264 for preview. Deliver in folder with assets. Include LUT if client grades.',
  },
  'Commercial': {
    platform: 'Commercial',
    codec: 'Apple ProRes 4444 XQ',
    resolution: '4096×2160 (4K DCI) or 3840×2160',
    bitrate: '~500 Mbps (ProRes 4444)',
    frameRate: '23.976 or 25 fps (per broadcast standard)',
    colorSpace: 'Rec.709 or P3 D65 (per broadcaster)',
    audioSpec: 'PCM 48kHz, 24-bit, Stereo (loudness: -23 LUFS EBU R128)',
    aspectRatio: '16:9 or 2.39:1 (Scope)',
    container: 'MOV (.mov)',
    notes: 'Check broadcaster specs before delivery. UK/EU = 25fps, 50i. US = 29.97fps. Always deliver OP47/CEA-608 closed captions if required.',
  },
  'Short Film': {
    platform: 'Short Film',
    codec: 'Apple ProRes 4444 or CinemaDNG RAW',
    resolution: '4096×1716 (4K Scope) or 2048×858 (2K Scope)',
    bitrate: '~500 Mbps (ProRes 4444)',
    frameRate: '23.976 or 24 fps',
    colorSpace: 'DCI P3 / ACES / Rec.709 (archive in ACES)',
    audioSpec: 'PCM 48kHz, 24-bit, 5.1 Surround preferred',
    aspectRatio: '2.39:1 (Cinemascope) or 2.35:1',
    container: 'MOV (.mov) / DCP for festival delivery',
    notes: 'For festival submissions, deliver DCP (Digital Cinema Package). Contact festival for exact spec. Include subtitles as SDH SRT file.',
  },
};
