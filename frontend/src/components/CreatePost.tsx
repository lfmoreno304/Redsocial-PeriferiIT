import { useState } from "react";
import { createPost } from "../api/posts.api";
import { useAuth } from "../context/AuthContext";

export default function CreatePost({ onCreated }: { onCreated: () => void }) {
  const { token } = useAuth();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!token) return;
    await createPost(token, message, title);
    setTitle("");
    setMessage("");
    onCreated();
  };
  return (
    <div className="card p-3 mb-4">
      <h5>Crear publicación</h5>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Titulo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mb-2"
          name=""
          id=""
          placeholder="Mensaje"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="btn btn-success" type="submit">Publicar</button>
      </form>
    </div>
  );
}
