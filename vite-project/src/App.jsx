import { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 10;

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
      setLoading(false);
    };

    fetchPosts();
  }, []);


  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;


  const visiblePosts = posts.slice(firstPostIndex, lastPostIndex);


  const totalPosts = posts.length;
  const totalPages = totalPosts % postsPerPage === 0
    ? totalPosts / postsPerPage
    : Math.floor(totalPosts / postsPerPage) + 1;

 
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

 
  const goToPage = (page) => {
    setCurrentPage(page);
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="App">
      <h1>Posts</h1>

      <div className="posts-container">
        {visiblePosts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

     
      <div className="pagination">
        {pageNumbers.map((number) => (
          <button
            key={number}
            className={currentPage === number ? "active" : ""}
            onClick={() => goToPage(number)}
          >
            {number}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
