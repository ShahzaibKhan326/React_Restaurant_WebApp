import { Row, Col, Typography, Button, Space } from "antd";

const { Title, Paragraph } = Typography;

function Hero() {
  return (
    <div
      style={{
        padding: "80px 70px",
        background: "#fff7e6",
      }}
    >
      <Row align="middle" gutter={40}>
        <Col span={12}>
          <Space direction="vertical" size="large">
            <Title
              level={1}
              style={{
                margin: 0,
                fontSize: "52px",
              }}
            >
              Delicious Food
              <br />
              Delivered Fresh
            </Title>

            <Paragraph
              style={{
                fontSize: "18px",
              }}
            >
              Enjoy freshly prepared meals made with quality ingredients.
              Experience the perfect taste for every occasion.
            </Paragraph>

            <Space>
              <Button type="primary" size="large">
                Order Now
              </Button>

              <Button size="large">
                View Menu
              </Button>
            </Space>
          </Space>
        </Col>

        <Col span={12}>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700"
            alt="Food"
            style={{
              width: "100%",
              borderRadius: "16px",
            }}
          />
        </Col>
      </Row>
    </div>
  );
}

export default Hero;