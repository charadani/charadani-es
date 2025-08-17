# Automatic Audio Duration and File Size Detection

Your Eleventy podcast setup now automatically detects audio duration and file size using the `get-audio-duration` package!

## How it works

When you create a podcast episode, you can now specify just the audio URL in your frontmatter, and the system will automatically calculate:

- **Duration** (in MM:SS format)
- **File size** (in bytes)
- **MIME type** (defaults to "audio/mpeg")

## Example Usage

### Minimal frontmatter (automatic detection):
```yaml
---
title: "My Podcast Episode"
date: 2024-01-01
audio:
  url: "/audio/my-episode.mp3"
  # duration, size, and type will be calculated automatically!
---
```

### Manual override (if you want to specify values):
```yaml
---
title: "My Podcast Episode"
date: 2024-01-01
audio:
  url: "/audio/my-episode.mp3"
  duration: "25:30"        # Manual override
  size: 12345678          # Manual override
  type: "audio/mpeg"      # Manual override
---
```

## Requirements

1. **Audio files must exist**: Place your MP3 files in the `/public/audio/` directory
2. **Supported formats**: The package works with MP3, WAV, FLAC, and other common audio formats
3. **Build-time calculation**: Duration is calculated during the build process

## Benefits

- **RSS Feed Compliance**: Podcast RSS feeds require duration and file size
- **Automatic Updates**: If you replace an audio file, the metadata updates automatically
- **Error Handling**: If a file is missing, you'll see a warning but the build continues
- **Performance**: Calculations happen only during build time, not at runtime

## File Structure

```
public/
  audio/
    episode-001.mp3    # Your actual audio files
    episode-002.mp3
    episode-003.mp3
content/
  podcast/
    episode-001.md     # Your episode content
    episode-002.md
    episode-003.md
```

## Implementation Details

The automatic detection is implemented in `/content/podcast/podcast.11tydata.js` using Eleventy's computed data feature. It only runs for pages tagged with "podcast" that have an `audio.url` property.

The system gracefully falls back to manual values if automatic detection fails, so your podcast will always build successfully!