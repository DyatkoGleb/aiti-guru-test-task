const API_BASE = 'https://dummyjson.com';

export class ApiError extends Error {
  public readonly status: number;
  public readonly url: string;
  public readonly details: unknown;

  constructor(message: string, status: number, url: string, details: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.url = url;
    this.details = details;
  }
}

function headersToRecord(headers: HeadersInit | undefined): Record<string, string> {
  if (!headers) return {};

  if (headers instanceof Headers) {
    const result: Record<string, string> = {};
    headers.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }

  if (Array.isArray(headers)) {
    const result: Record<string, string> = {};
    for (const [key, value] of headers) {
      result[key] = value;
    }
    return result;
  }

  return headers;
}

function getErrorMessage(details: unknown): string | null {
  if (!details || typeof details !== 'object') return null;
  const maybe = details as Record<string, unknown>;
  return typeof maybe.message === 'string' ? maybe.message : null;
}

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...headersToRecord(options.headers),
  };

  const res = await fetch(url, { ...options, headers });

  const contentType = res.headers.get('content-type') ?? '';
  const parsed: unknown = contentType.includes('application/json')
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    const message = getErrorMessage(parsed) ?? `Request failed with status ${res.status}`;
    throw new ApiError(message, res.status, url, parsed);
  }

  return parsed as T;
}
