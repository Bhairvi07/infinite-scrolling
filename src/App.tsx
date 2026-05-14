import { useEffect, useState } from "react";
import axios from "axios";

type Product = {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  brand: string;
  category: string;
  description: string;
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `https://dummyjson.com/products?limit=10&skip=${page * 10}`
      );

      setProducts((prev) => [...prev, ...response.data.products]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200;

      if (bottom && !loading) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #eef2ff, #fdf2f8, #ecfeff)",
        padding: "35px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        <h1
          style={{
            fontSize: "46px",
            marginBottom: "10px",
            color: "#111827",
          }}
        >
          Discover Products
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Infinite Scrolling
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "25px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              background: "white",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              transition: "0.3s",
              border: "1px solid #f1f1f1",
            }}
          >
            <div
              style={{
                height: "240px",
                overflow: "hidden",
                background: "#f9fafb",
              }}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div
              style={{
                padding: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    background: "#eef2ff",
                    color: "#4338ca",
                    padding: "6px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                >
                  {product.category}
                </span>

                <span
                  style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#111827",
                  }}
                >
                  ${product.price}
                </span>
              </div>

              <h2
                style={{
                  margin: "0 0 8px",
                  color: "#111827",
                }}
              >
                {product.title}
              </h2>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  marginBottom: "15px",
                }}
              >
                {product.description}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      color: "#9ca3af",
                      fontSize: "13px",
                    }}
                  >
                    Brand
                  </p>

                  <p
                    style={{
                      margin: 0,
                      fontWeight: "bold",
                      color: "#374151",
                    }}
                  >
                    {product.brand}
                  </p>
                </div>

                <button
                  style={{
                    background:
                      "linear-gradient(to right, #6366f1, #8b5cf6)",
                    color: "white",
                    border: "none",
                    padding: "12px 18px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    boxShadow: "0 6px 14px rgba(99,102,241,0.3)",
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div
          style={{
            textAlign: "center",
            padding: "30px",
            color: "#6b7280",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Loading more products...
        </div>
      )}
    </div>
  );
}

export default App;