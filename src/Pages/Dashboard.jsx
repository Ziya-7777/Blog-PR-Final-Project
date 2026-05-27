import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import { deleteBlog, getBlogs } from '../services/api';

const Dashboard = () => {

  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      const data = await getBlogs();

      if (user?.role == "admin") {
        setBlogs(data);
      } else {
        const myBlogs = data.filter((blog) => blog.userId == user?.id);
        setBlogs(myBlogs);
      }
    };

    if (user) fetchBlogs();
  }, [user, refreshKey]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog ?");
    if (confirmDelete) {
      await deleteBlog(id);
      setRefreshKey(k => k + 1);
    }
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Dashboard</h2>
          <p className="muted">Welcome {user?.name}</p>
          <p className="muted">Role: {user?.role}</p>
        </div>

        <div className="text-end">
          <h3 className="mb-0">{blogs.length}</h3>
          <small className="muted">Total Blogs</small>
        </div>
      </div>

      {blogs.length == 0 ? (
        <div className="card p-4">
          <h4>No Blogs Found</h4>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table dashboard-table table-striped align-middle">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr key={blog.id}>
                  <td>{blog.title}</td>
                  <td>
                    <span className="muted">{blog.category}</span>
                    </td>
                  <td className="muted">{blog.date}</td>
                  <td>
                    <button 
                    className="btn btn-sm btn-outline-primary me-2" 
                    onClick={() => navigate(`/EditBlog/${blog.id}`)}>
                      Edit
                    </button>
                    <button 
                    className="btn btn-sm btn-outline-danger" 
                    onClick={() => handleDelete(blog.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Dashboard
