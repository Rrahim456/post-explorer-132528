function PostCard({ post }) {
  return (
    <div style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
      <h3>{post.id}. {post.title}</h3>
      <p><strong>User ID:</strong> {post.userId}</p>
      <p>{post.body}</p>
    </div>
  )
}

export default PostCard