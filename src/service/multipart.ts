export function toMultipart(request: object, image?: File) {
  const body = new FormData();
  body.append('request', new Blob([JSON.stringify(request)], { type: 'application/json' }));
  if (image) body.append('image', image);
  return body;
}
