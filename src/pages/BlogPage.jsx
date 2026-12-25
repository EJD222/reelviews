import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import BlogPost from '../features/blog/BlogPost';
import BlogSidebar from '../features/blog/BlogSidebar';
import PostForm from '../features/blog/PostForm';
import bannerImage from '../assets/images/blog-banner.jpg';

export default function BlogPage() {
  // Posts are kept in memory only, so they reset when you leave the page.
  const [posts, setPosts] = useState([]);

  const addPost = (post) => {
    setPosts((current) => [...current, { ...post, id: crypto.randomUUID() }]);
  };

  return (
    <>
      <PageBanner name="blog" title="BLOG" image={bannerImage} />
      <div className="container blog-content">
        <div className="row">
          <div className="col-md-8 blog-main">
            <PostForm onSubmit={addPost} />
            <div className="row">
              {posts.map((post) => (
                <BlogPost key={post.id} {...post} />
              ))}
            </div>
          </div>
          <div className="col-md-4">
            <BlogSidebar />
          </div>
        </div>
      </div>
    </>
  );
}
