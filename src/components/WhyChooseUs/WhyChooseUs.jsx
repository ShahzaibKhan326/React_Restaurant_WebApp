import { Card, Col, Row, Typography } from "antd";
import {
  CoffeeOutlined,
  UserOutlined,
  RocketOutlined,
  HeartOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const features = [
  {
    id: 1,
    icon: <CoffeeOutlined style={{ fontSize: 40, color: "#fa8c16" }} />,
    title: "Fresh Ingredients",
    description: "We use fresh and high-quality ingredients every day.",
  },
  {
    id: 2,
    icon: <UserOutlined style={{ fontSize: 40, color: "#fa8c16" }} />,
    title: "Expert Chefs",
    description: "Our experienced chefs prepare every meal with care.",
  },
  {
    id: 3,
    icon: <RocketOutlined style={{ fontSize: 40, color: "#fa8c16" }} />,
    title: "Fast Delivery",
    description: "Quick and reliable delivery right to your doorstep.",
  },
  {
    id: 4,
    icon: <HeartOutlined style={{ fontSize: 40, color: "#fa8c16" }} />,
    title: "Best Service",
    description: "Friendly staff and excellent customer service.",
  },
];

function WhyChooseUs() {
  return (
    <div
      style={{
        padding: "80px 60px",
        background: "#fff7e6",
      }}
    >
      <Title
        level={2}
        style={{
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        Why Choose Us
      </Title>

      <Row gutter={[24, 24]}>
        {features.map((feature) => (
          <Col span={6} key={feature.id}>
            <Card
              hoverable
              style={{
                textAlign: "center",
                height: "100%",
              }}
            >
              {feature.icon}

              <Title level={4} style={{ marginTop: 20 }}>
                {feature.title}
              </Title>

              <Paragraph>{feature.description}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default WhyChooseUs;