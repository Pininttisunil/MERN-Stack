import { useEffect, useState } from 'react';
import API from '../api';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');

  const fetchFeed = async () => {
    try {
      const res = await API.get('/posts/feed');
      setPosts(res.data);
    } catch(err) {
      console.error(err);
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    try {
      await API.post('/posts', { content });
      setContent('');
      fetchFeed();
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchFeed(); }, []);

  return (
    <div>
      <form onSubmit={createPost}>
        <input placeholder="What's on your mind?" value={content} onChange={e=>setContent(e.target.value)} />
        <button>Post</button>
      </form>
      <div>
        {posts.map(p => (
          <div key={p._id}>
            <b>{p.author.name}</b>: {p.content}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Feed;