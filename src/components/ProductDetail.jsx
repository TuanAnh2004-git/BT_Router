import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("products");
    if (data) {
      const products = JSON.parse(data);
      const found = products.find((p) => p.id === parseInt(id));
      setProduct(found);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="container mt-4">
        <h4>Không tìm thấy sản phẩm</h4>
        <Link to="/" className="btn btn-secondary mt-2">
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>Chi tiết sản phẩm</h2>
      <div className="card p-3 mt-3">
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "300px", objectFit: "contain" }}
        />
        <h4 className="mt-3">{product.name}</h4>
        <p className="fw-bold">{product.price}</p>
        <Link to="/" className="btn btn-secondary mt-2">
          Quay lại danh sách
        </Link>
      </div>
    </div>
  );
}

export default ProductDetail;
