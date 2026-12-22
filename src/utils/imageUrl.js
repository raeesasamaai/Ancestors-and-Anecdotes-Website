/*
 * Build a Netlify Image CDN URL.
 * On localhost we use the original file, because the image
 * service only works on Netlify.
 */
export function imageUrl(path, width = 900) {
  const host =
    typeof window !== "undefined" ? window.location.hostname : "";

  if (host === "localhost" || host === "127.0.0.1") {
    return path;
  }

  return (
    "/.netlify/images?url=" +
    encodeURIComponent(path) +
    `&w=${width}&fm=webp&q=70`
  );
}