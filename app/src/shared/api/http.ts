const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:7070";

export async function getJSON<T>(path: string, signal?: AbortSignal): Promise<T> {
    const result = await fetch(`${API_URL}${path}`, { signal });

    if (!result.ok)
        throw new Error(`HTTP ${result.status}`);

    return result.json() as Promise<T>;
}
