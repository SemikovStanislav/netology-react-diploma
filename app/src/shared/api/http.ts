const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:7070";

export async function getJSON<T>(path: string, signal?: AbortSignal): Promise<T> {
    const result = await fetch(`${API_URL}${path}`, { signal });

    if (!result.ok)
        throw new Error(`HTTP ${result.status}`);

    return result.json() as Promise<T>;
}

export async function postJSON(
    path: string,
    body: unknown,
    signal?: AbortSignal
) {
    const url = `${API_URL}${path}`

    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal,
    });

    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`POST ${url} failed: ${res.status} ${text}`);
    }
}