import { Row, Col, Typography, Button, Space } from "antd";

const { Title, Paragraph } = Typography;

function About() {
  return (
    <div
      style={{
        padding: "80px 60px",
        background: "#fff7e6",
      }}
    >
      <Row gutter={50} align="middle">
        <Col span={12}>
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800"
            alt="Restaurant"
            style={{
              width: "100%",
              borderRadius: "16px",
            }}
          />
        </Col>

        <Col span={12}>
          <Space direction="vertical" size="large">
            <Title level={2}>About Our Restaurant</Title>

            <Paragraph style={{ fontSize: 16 }}>
              We prepare fresh meals every day using high-quality ingredients.
              Our chefs combine traditional recipes with modern flavors to
              create an unforgettable dining experience.
            </Paragraph>

            <Paragraph>
              ✔ Fresh Ingredients <br />
              ✔ Professional Chefs <br />
              ✔ Fast Service <br />
              ✔ Cozy Environment
            </Paragraph>

            <Button type="primary" size="large">
              Learn More
            </Button>
          </Space>
        </Col>
      </Row>
    </div>
  );
}

export default About;