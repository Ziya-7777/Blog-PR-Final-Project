import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import { deleteBlog, getBlogById } from '../services/api';
import Loading from '../Components/Loading'

const BlogDetails = () => {

  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      const data = await getBlogById(id);
      setBlog(data)
    }

    fetchBlog();
  }, [id])

  const handleDelete = async () => {

    let confirm = window.confirm("Do you want to delete this blog?")

    if (confirm) {
      await deleteBlog(id);
      navigate("/")
    }

  }

  if (!blog) {
    return <Loading />
  }

  const check = user && (
    user.role == "admin" || user.id == blog.userId
  )

  return (
    <div className="container">
      <div className="row g-4">
        <div className="col-md-6">
          {blog.imageUrl && (
            <img src={blog.imageUrl} alt={blog.title} className="img-fluid rounded" />
          )}
        </div>

        <div className="col-md-6">
          <div className="card p-4">
            <div className="mb-2 muted">{blog.category}</div>
            <h2 className="mb-2">{blog.title}</h2>
            <div className="mb-3 muted">By {blog.author} • {blog.date}</div>
            <p className="mb-4">{blog.description}</p>

            {check && (
              <div className="d-flex gap-2">
                <button 
                className="btn btn-outline-primary" 
                onClick={() => navigate(`/EditBlog/${blog.id}`)}>
                  Edit
                  </button>
                <button 
                className="btn btn-outline-danger" 
                onClick={handleDelete}>
                  Delete
                  </button>
                <button 
                className="btn btn-secondary" 
                onClick={() => navigate(-1)}>
                  Back
                  </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogDetails
