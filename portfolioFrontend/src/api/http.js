export class ApiError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function messageFor(status) {
  switch (status) {
    case 400: return 'De ingevulde gegevens zijn niet geldig.';
    case 401: return 'Je bent niet ingelogd (401). Log in met een Editor- of Admin-account.';
    case 403: return 'Je hebt geen toestemming voor deze actie (403). Alleen Editor en Admin mogen inhoud beheren.';
    case 404: return 'Dit item bestaat niet (meer).';
    default: return 'Er ging iets mis. Probeer het later opnieuw.';
  }
}

export async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: options.body
      ? { 'Content-Type': 'application/json', ...options.headers }
      : options.headers,
  });

  if (response.ok) {
    return response.status === 204 ? null : response.json();
  }

  let details = [];
  if (response.status === 400) {
    const body = await response.json().catch(() => null);
    if (body?.errors) details = Object.values(body.errors).flat();
  }
  throw new ApiError(response.status, messageFor(response.status), details);
}