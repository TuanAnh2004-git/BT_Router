import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function ListProduct() {
  const products = [
    {
      id: 1,
      name: "Điện thoại iPhone 15 Pro",
      price: "30.000.000 VND",
      image:
        "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-1-1-750x500.jpg",
    },
    {
      id: 2,
      name: "Điện thoại OPPO Reno11 5G",
      price: "10.600.000 VND",
      image:
        "https://cdn.tgdd.vn/Products/Images/42/314209/oppo-reno-11-xanh-1-1-750x500.jpg",
    },
    {
      id: 3,
      name: "Điện thoại vivo Y17s",
      price: "3.300.000 VND",
      image:
        "https://static-01.daraz.pk/p/e2331fef5351e02454f336f1ee5d30bb.jpg",
    },
    {
      id: 4,
      name: "Điện thoại Nokia 8210 4G",
      price: "3.300.000 VND",
      image:
        "https://chuyenphanphoi.vn/thumb/460x450/2/95/upload/product/201541560392.jpg",
    },
  ];

  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Lấy query param "name" từ URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("name") || "";
    setSearchTerm(query);

    if (query) {
      const results = products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(results);
    } else {
      setFilteredProducts(products);
    }
  }, [location.search]);

  // Khi nhấn tìm kiếm thì update URL
  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/list-product?name=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/list-product");
    }
  };

  return (
    <div className="container" style={{ paddingLeft: "150px" }}>
      <h2 className="text-center my-4">List product</h2>

      {/* Thanh tìm kiếm */}
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên"
          className="form-control"
          style={{ width: "300px", marginRight: "10px" }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Tìm kiếm
        </button>
      </div>

      <div className="row">
        {location.search ? (
          <>
            <h5 className="text-success mb-3">
              Kết quả tìm kiếm cho: "{searchTerm}"
            </h5>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <div className="col-md-6 mb-4" key={p.id}>
                  <div className="card h-100 border border-success shadow">
                    <img
                      src={p.image}
                      className="card-img-top"
                      style={{
                        width: "100%",
                        height: "250px",
                        objectFit: "contain",
                      }}
                      alt={p.name}
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title text-success">{p.name}</h5>
                      <p className="card-text">{p.price}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-danger">
                Không tìm thấy sản phẩm nào
              </p>
            )}
          </>
        ) : (
          products.map((p) => (
            <div className="col-md-3 mb-4" key={p.id}>
              <div className="card h-100">
                <img
                  src={p.image}
                  className="card-img-top"
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "contain",
                  }}
                  alt={p.name}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">{p.price}</p>
                  <Link to={`/product/${p.id}`} className="btn btn-primary">
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ListProduct;
