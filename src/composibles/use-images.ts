// export function getImageUrl(image: string) {
//   return `${process.env.IMAGE_BASE_URL}/${image}`;
// }
// export function getImageUrl(image: string) {
//   // If image path could already be a full URL, return as-is
//   if (image.startsWith('http')) return image;

//   const base = process.env.IMAGE_BASE_URL?.replace(/\/$/, ''); // strip trailing slash
//   const path = image.startsWith('/') ? image : `/${image}`;
//   return `${base}${path}`;
// }

export function getImageUrl(image: string) {
  if (!image) return '';

  if (image.startsWith('http')) return image;

  const base = process.env.IMAGE_BASE_URL?.replace(/\/$/, '');

  // remove production prefix
  const cleaned = image.replace(/^production\//, '');

  return `${base}/${cleaned}`;
}
