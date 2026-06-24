/**
 * Converts a YouTube watch/shorts URL to an embeddable /embed/ URL.
 * @param {string} url
 * @returns {string}
 */
export const getEmbedUrl = (url) => {
  if (!url) return '';
  if (url.includes('/embed/')) return url;

  let videoId = '';
  try {
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1]?.split(/[?#]/)[0];
    } else if (url.includes('youtube.com/watch')) {
      const urlParams = new URLSearchParams(url.split('?')[1]);
      videoId = urlParams.get('v');
    } else if (url.includes('youtube.com/shorts/')) {
      videoId = url.split('youtube.com/shorts/')[1]?.split(/[?#]/)[0];
    }
  } catch (e) {
    console.error('Error parsing video URL:', e);
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};
