import React, { useEffect, useState } from "react";
import { Button, Card, Container, Form, Row, Col } from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
function ProductList() {
  // Dữ liệu sản phẩm mẫu
  const phone = [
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

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  // Load dữ liệu ban đầu từ localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      localStorage.setItem("products", JSON.stringify(phone));
      setProducts(phone);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Cập nhật khi query string thay đổi
  useEffect(() => {
    const nameParam = searchParams.get("name") || "";
    setSearchTerm(nameParam);

    if (nameParam) {
      const filtered = phone.filter((p) =>
        p.name.toLowerCase().includes(nameParam.toLowerCase())
      );
      setProducts(filtered);
    } else {
      setProducts(phone);
    }
  }, [searchParams]);

  // Lọc sản phẩm và cập nhật URL
  const handleSearch = () => {
    if (searchTerm.trim()) {
      setSearchParams({ name: searchTerm });
    } else {
      setSearchParams({});
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center">List product</h2>
      <Row className="mb-4 justify-content-end">
        <Col md={3}>
          <Form.Control
            type="text"
            placeholder="Tìm kiếm theo tên"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </Col>
        <Col md="auto">
          <Button onClick={handleSearch}>Tìm kiếm</Button>
        </Col>
      </Row>

      <Row>
        {products.map((product) => (
          <Col md={3} key={product.id} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ height: "250px", objectFit: "contain" }}
              />
              <Card.Body className="text-center">
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>{product.price}</Card.Text>
                <Button
                  as={Link}
                  to={`/product/${product.id}`}
                  variant="primary"
                >
                  Xem chi tiết
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductList;
