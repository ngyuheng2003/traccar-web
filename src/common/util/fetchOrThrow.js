export default async (input, init) => {
  const response = await fetch(input, init);
  if (!response.ok) {
    const body = await response.text();
    let error;
    if (response.headers.get('content-type')?.split(';')[0].trim() === 'application/json') {
      try {
        error = JSON.parse(body);
      } catch {
        // Use the original response if the body is malformed.
      }
    }
    const message =
      error?.code === 'INVALID_PASSWORD_FORMAT' && typeof error.message === 'string'
        ? error.message
        : body;
    throw new Error(message);
  }
  return response;
};
