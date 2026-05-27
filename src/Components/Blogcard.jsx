import { Link } from "react-router-dom";
import './Blogcard.css'

const BlogCard = ({ blog }) => {
  return (
    <div className="card">
      <img
        src={blog.imageUrl}
        alt={blog.title}
        className="blog-image"
      />

      <div className="p-3">
        <div className="card-category">
          <span>{blog.category}</span>
        </div>

        <h2 className="card-title">
          {blog.title}
        </h2>

        <div className="card-body">
          <p>{blog.description}</p>
        </div>

        <div className="card-footer">
          <small>Author: {blog.author}</small>
          <small>{blog.date}</small>
        </div>

        <Link
          to={`/blog/${blog.id}`}
          className="card-button"
        >
          More Info
        </Link>
      </div>
    </div>


    
  );
  
};

export default BlogCard;