type Post = {
  id: number;
  title: string;
  message: string;
  userId: number;
  createdAt: string;
  userName: string;
};

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <div>
      {posts.map((post) => (
        <div key={post.id} className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <p className="card-text">{post.message}</p>
            <small className="text-muted">
              Creado por {post.userName} el {new Date(post.createdAt).toLocaleDateString()}
            </small>
          </div>
        </div>
      ))}
    </div>
  );
}
