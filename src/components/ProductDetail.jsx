import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Image } from "react-bootstrap";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const found = savedProducts.find((p) => p.id === parseInt(id));
    setProduct(found);
  }, [id]);

  if (!product) {
    return <h3 className="text-center mt-4">Không tìm thấy sản phẩm</h3>;
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={4}>
          <Image
            src={product.image}
            alt={product.name}
            fluid
            style={{ borderRadius: "10px" }}
          />
        </Col>
        <Col md={8}>
          <h5>
            <strong>Id:</strong> {product.id}
          </h5>
          <h5>
            <strong>ProductName:</strong> {product.name}
          </h5>
          <h5>
            <strong>Price:</strong> {product.price}
          </h5>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetail;
