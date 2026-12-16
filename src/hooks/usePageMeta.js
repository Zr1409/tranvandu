import { useEffect } from 'react';

/** Sets the browser tab title and the meta description. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
