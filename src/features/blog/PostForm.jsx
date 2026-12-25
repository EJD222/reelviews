import { useState } from 'react';
import { resizeImage } from './resizeImage';

const EMPTY_POST = { title: '', author: '', content: '', imageUrl: '' };

export default function PostForm({ onSubmit }) {
  const [post, setPost] = useState(EMPTY_POST);

  const updateField = (field, value) => setPost((current) => ({ ...current, [field]: value }));

  const handleChange = (event) => updateField(event.target.name, event.target.value);

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      updateField('imageUrl', await resizeImage(file, 300, 200));
    } catch {
      alert('That file could not be read as an image.');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!post.title.trim() || !post.content.trim()) return;
    onSubmit(post);
    setPost(EMPTY_POST);
    event.target.reset(); // clears the file input, which React cannot control
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="cnb">CREATE A NEW BLOG POST</h3>
      <input
        type="text"
        name="title"
        className="form-control mb-3"
        placeholder="Title"
        aria-label="Title"
        value={post.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        className="form-control mb-3"
        placeholder="Author"
        aria-label="Author"
        value={post.author}
        onChange={handleChange}
      />
      <textarea
        name="content"
        className="form-control mb-3"
        placeholder="Content"
        aria-label="Content"
        value={post.content}
        onChange={handleChange}
      />
      <label className="mb-2" htmlFor="thumbnail">
        Thumbnail:
      </label>
      <div className="input-group mb-3">
        <input
          type="file"
          id="thumbnail"
          className="form-control thumbnail-input"
          accept="image/*"
          onChange={handleImageChange}
        />
      </div>
      <button type="submit" className="post-btn">
        Add Post
      </button>
    </form>
  );
}
