import { useEffect } from 'react';

export function useSEO(title, description) {
  useEffect(() => {
    if (title) {
      document.title = `11-Planet | ${title}`;
    }
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
}

export default useSEO;
