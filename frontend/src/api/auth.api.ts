export async function loginRequest(username: string, password: string): Promise<string> {
    const response = await fetch(`${import.meta.env.VITE_AUTH_API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });
    if (!response.ok) {
        throw new Error('Credenciales incorrectas');
    }
    const data = await response.json();
    return data.access_token;
}