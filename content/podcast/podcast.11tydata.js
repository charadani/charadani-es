import { getAudioDurationInSeconds } from "get-audio-duration";
import { statSync } from "fs";
import path from "path";

export default {
  tags: ["podcast"],
  layout: "layouts/post.njk",
  eleventyComputed: {
    audio: async (data) => {
      if (data.audio && data.audio.url) {
        try {
          // Get the file path (remove leading slash and prepend public)
          const audioPath = path.join("./public", data.audio.url);
          
          // Only calculate if duration or size is missing
          if (!data.audio.duration || !data.audio.size) {
            const duration = await getAudioDurationInSeconds(audioPath);
            const stats = statSync(audioPath);
            
            // Format duration as MM:SS
            const minutes = Math.floor(duration / 60);
            const seconds = Math.floor(duration % 60);
            const formattedDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            return {
              ...data.audio,
              duration: data.audio.duration || formattedDuration,
              size: data.audio.size || stats.size,
              type: data.audio.type || "audio/mpeg"
            };
          }
        } catch (error) {
          console.warn(`Could not get audio metadata for ${data.audio.url}:`, error.message);
        }
      }
      return data.audio;
    }
  }
};