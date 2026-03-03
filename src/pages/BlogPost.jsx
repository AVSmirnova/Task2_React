import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export function BlogPost() {
  const { id } = useParams()
  const [post, setPost] = useState({})

  useEffect(() => {
    fetch(`http://localhost:3000/api/quotes/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
      .catch(err => console.error(err))
  }, [id])

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.text}</p>
    </div>
  )
}