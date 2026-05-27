import { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { createBlog } from '../services/api';

const CreateBlog = () => {

  const CATEGORIES = [
    "Fashion",
    "Beauty",
    "Model",
    "Brand",
    "Other"
  ];


  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Fashion",
    author: user?.name || "",
    imageUrl: "",
    date: ""
  })
  const [loading, setloading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setloading(true)
      const newBlog = { ...form, userId: user?.id }
      await createBlog(newBlog)
      navigate("/")
    } catch (err) {
      console.error(err)
      alert('Failed to create blog')
    } finally {
      setloading(false)
    }

  }

  return (
    <div className="create-page">
      <div className="container">
        <div className="create-card">
          <div className="page-head">
            <div>
              <span className="page-badge">Create</span>
              <h2>Create new blog post</h2>
              <p className="page-copy">
                Build a rich story with a category, author, and a beautiful cover image.
              </p>
            </div>
            <div className="page-meta">
              <strong>Author</strong>
              <span>{user?.name || 'Guest writer'}</span>
            </div>
          </div>

          <form className="create-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="title">Blog title</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  placeholder="Enter blog title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="imageUrl">Cover image URL</label>
                <input
                  id="imageUrl"
                  type="url"
                  name="imageUrl"
                  placeholder="Enter image URL"
                  value={form.imageUrl}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="category">Category</label>
                <select 
                id="category" 
                name="category" 
                value={form.category} 
                onChange={handleChange}>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="date">Publish date</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-field textarea-field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Enter blog description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button 
              type="submit" 
              className="btn btn-accent" 
              disabled={loading}>
                {loading ? 'Publishing...' : 'Publish Blog'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateBlog
