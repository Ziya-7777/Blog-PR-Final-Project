import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { getBlogById, updateBlog } from '../services/api';

const EditBlog = () => {

  const CATEGORIES = [
    "Fashion",
    "Beauty",
    "Model",
    "Brand",
    "Other"
  ];

  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      const data = await getBlogById(id);
      setForm(data)
    }

    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      setLoading(true)
      await updateBlog(id, form)
      navigate(`/blog/${id}`)
    }catch(err){
      console.error(err)
      alert('Failed to update')
    }finally{
      setLoading(false)
    }

  }

if (!form) {
    return (
      <h2>Loading...</h2>
    )
  }

  return (
    <div className="container">
      <div className="row justify-content-center mt-4">
        <div className="col-md-8">
          <div className="card p-4">
            <h2 className="mb-3">Edit Blog</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input 
                type="text" 
                name="title" 
                className="form-control" 
                placeholder="Enter Blog Title" 
                value={form.title} 
                onChange={handleChange} required />
              </div>

              <div className="mb-3">
                <input 
                type="text" 
                name="author" 
                className="form-control" 
                placeholder="Enter Author Name" 
                value={form.author} 
                onChange={handleChange} required />
              </div>

              <div className="mb-3">
                <input 
                type="text" 
                name="imageUrl" 
                className="form-control" 
                placeholder="Enter Image URL" 
                value={form.imageUrl} 
                onChange={handleChange} />
              </div>

              <div className="mb-3">
                <select 
                name="category" 
                className="form-select" 
                value={form.category} 
                onChange={handleChange}>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <input 
                type="date" 
                name="date" 
                className="form-control" 
                value={form.date || ''} 
                onChange={handleChange} />
              </div>

              <div className="mb-3">
                <textarea 
                name="description" 
                className="form-control" 
                placeholder="Enter Blog Description" 
                value={form.description} 
                onChange={handleChange} 
                rows="6" required />
              </div>

              <div className="d-flex gap-2">
                <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={loading}>{loading ? 'Updating...' : 'Update Blog'}
                </button>
                <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => navigate(-1)}>Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )

}

export default EditBlog
