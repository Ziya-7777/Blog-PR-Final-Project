import { useEffect, useState } from 'react'
import Loading from '../Components/Loading';
import Blogcard from '../Components/Blogcard'
import { getBlogs } from '../services/api'
<style>
@import url('https://fonts.googleapis.com/css2?family=Lobster+Two:ital,wght@0,400;0,700;1,400;1,700&family=Playwrite+GB+S+Guides:ital@0;1&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');
</style>

const Home = () => {

  const CATEGORIES = [
    "All",
    "Fashion",
    "Beauty",
    "Makeup",
    "Brand",
    "Model",
    "Style",
    "Other"
  ];

  const limit = 6;

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:3000/blogs");
      const data = await getBlogs();
      console.log(data[0]);
      setBlogs(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  fetchBlogs();
}, []);

  const filteredBlogs = blogs.filter((blog) => {
    const serMatch = blog.title.toLowerCase().includes(search.toLowerCase());
    const catMatch = category == "All" || blog.category == category;

    return serMatch && catMatch;
  });

  const totalPage = Math.max(1, Math.ceil(filteredBlogs.length / limit));
  const currentBlogs = filteredBlogs.slice((page - 1) * limit, page * limit);

  useEffect(() => {
    if (page > totalPage) {
      setPage(totalPage);
    }
  }, [page, totalPage]);


  return (
    <>
      <div className='container'>
        <div className='hero'>
          <h1>Explore Blogs</h1>
          <input type="text" placeholder='Search Blogs' value={search} onChange={(e) => {
            setSearch(e.target.value);
            setPage(1)
          }} />
        </div>
        <div className='category'>
          {
            CATEGORIES.map((data) => (
              <button
                key={data}
                className={category == data ? 'active' : ''}
                onClick={() => {
                  setCategory(data);
                  setPage(1);
                }}
              >
                {data}
              </button>
            ))
          }
        </div>
        {
          loading ?
            (<Loading />)
            : (
              <>
                {
                  currentBlogs.length > 0 ?
                    <div className="card-grid">
                      {
                        currentBlogs.map((blog) => (
                          <Blogcard
                            key={blog.id}
                            blog={blog}
                          />
                        ))
                      }
                    </div>
                    : (
                      <div>
                        <h2>No Blogs Found</h2>
                      </div>
                    )
                }
                {
                  totalPage > 1 && (
                    <nav className="pagination" aria-label="Blog pagination">
                      <button
                        className={`page-btn ${page <= 1 ? 'disabled' : ''}`}
                        onClick={() => page > 1 && setPage(page - 1)}
                        disabled={page <= 1}
                        aria-label="Previous page"
                      >«</button>

                      {[...Array(totalPage)].map((_, index) => (
                        <button
                          key={index}
                          className={`page-btn ${index + 1 == page ? 'active' : ''}`}
                          onClick={() => setPage(index + 1)}
                          aria-current={index + 1 == page ? 'page' : undefined}
                          disabled={index + 1 == page}
                        >{index + 1}</button>
                      ))}

                      <button
                        className={`page-btn ${page >= totalPage ? 'disabled' : ''}`}
                        onClick={() => page < totalPage && setPage(page + 1)}
                        disabled={page >= totalPage}
                        aria-label="Next page"
                      >»</button>
                    </nav>
                  )
                }
              </>
            )
        }
      </div>
    </>
  )
}

export default Home
