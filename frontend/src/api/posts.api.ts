const POSTS_API = import.meta.env.VITE_POSTS_API_URL;

export async function getPosts(token: string) {
    const response = await fetch(`${POSTS_API}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Error al obtener los posts');
    }

    return response.json();
}

export async function createPost(token: string, message: string, title: string) {
    const response = await fetch(`${POSTS_API}`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, title }),
    });

    if (!response.ok) {
        throw new Error('Error al crear el post');
    }

    return response.json();
}