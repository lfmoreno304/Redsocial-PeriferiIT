import { useEffect, useState } from "react";
import { getPosts } from "../api/posts.api";
import { useAuth } from "../context/AuthContext";
import CreatePost from "../components/CreatePost";
import PostList from "../components/PostList";

export default function Posts() {
  const { token, logout } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);

  const loadPosts = async () => {
    if (!token) return;
    const data = await getPosts(token);
    setPosts(data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Publicaciones</h2>
        <button className="btn btn-outline-danger" onClick={logout}>Cerrar sesión</button>
      </div>
        <CreatePost onCreated={loadPosts} />
        <PostList posts={posts} />
    </div>
  );
}
