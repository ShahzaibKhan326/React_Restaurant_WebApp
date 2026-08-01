import { Avatar, Card, Col, Rate, Row, Typography } from "antd";

const { Title, Paragraph } = Typography;

const testimonials = [
  {
    id: 1,
    name: "John Smith",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    review:
      "Amazing food and excellent service. I will definitely come back again!",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    review:
      "The burgers were delicious and the atmosphere was very welcoming.",
  },
  {
    id: 3,
    name: "Michael Brown",
    image: "https://i.pravatar.cc/150?img=8",
    rating: 4.5,
    review:
      "Fresh ingredients, fast service, and reasonable prices. Highly recommended!",
  },
];

function Testimonials() {
  return (
    <div
      style={{
        padding: "80px 60px",
        background: "#ffffff",
      }}
    >
      <Title
        level={2}
        style={{
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        What Our Customers Say
      </Title>

      <Row gutter={24}>
        {testimonials.map((customer) => (
          <Col span={8} key={customer.id}>
            <Card
              hoverable
              style={{
                textAlign: "center",
                height: "100%",
              }}
            >
              <Avatar
                size={80}
                src={customer.image}
              />

              <Title
                level={4}
                style={{
                  marginTop: 20,
                  marginBottom: 8,
                }}
              >
                {customer.name}
              </Title>

              <Rate
                disabled
                allowHalf
                defaultValue={customer.rating}
              />

              <Paragraph
                style={{
                  marginTop: 20,
                }}
              >
                "{customer.review}"
              </Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Testimonials;