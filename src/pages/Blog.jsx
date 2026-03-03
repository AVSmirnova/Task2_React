import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Blog.css'

export function Blog() {
  const [posts, setPosts] = useState([])
const [currentPage, setCurrentPage] = useState(1);

const postsPerPage = 5;

const indexOfLastPost = currentPage * postsPerPage;
const indexOfFirstPost = indexOfLastPost - postsPerPage;
const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

const totalPages = Math.ceil(posts.length / postsPerPage);

useEffect(() => {
    fetch("http://localhost:3000/api/")
    .then(res => res.json())
    .then(data => {
      console.log("DATA FROM API:", data); 
      setPosts(data);
    });
}, []);

  return (
  <div className="blog">
  <h1 className="blog-title">Блог</h1>

  <div className="blog-list">
    {currentPosts.map(post => (
      <div key={post.id} className="blog-card">
        <Link to={`/blog/${post.id}`} className="blog-link">
          <h3 className="blog-author">{post.author}</h3>
          <p className="blog-quote">{post.quote}</p>
        </Link>
      </div>
    ))}
  </div>

  <div className="pagination">
  <button 
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(prev => prev - 1)}
  >
    Назад
  </button>

  <span>Страница {currentPage} из {totalPages}</span>

  <button 
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(prev => prev + 1)}
  >
    Вперёд
  </button>
</div>
</div>


  )

  


}