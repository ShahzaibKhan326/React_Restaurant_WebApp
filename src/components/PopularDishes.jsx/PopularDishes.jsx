import { Card, Row, Col, Typography, Rate, Button } from "antd";

const { Title, Paragraph } = Typography;

const dishes = [
  {
    id: 1,
    name: "Grilled Burger",
    price: "$12",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    id: 2,
    name: "Italian Pizza",
    price: "$18",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    id: 3,
    name: "Creamy Pasta",
    price: "$15",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600",
  },
];

function PopularDishes() {
  return (
    <div style={{ padding: "70px 60px", background: "#fff" }}>
      <Title level={2} style={{ textAlign: "center", marginBottom: 50 }}>
        Popular Dishes
      </Title>

      <Row gutter={24}>
        {dishes.map((dish) => (
          <Col span={8} key={dish.id}>
            <Card
              hoverable
              cover={
                <img
                  src={dish.image}
                  alt={dish.name}
                  style={{
                    height: 220,
                    objectFit: "cover",
                  }}
                />
              }
            >
              <Title level={4}>{dish.name}</Title>

              <Paragraph>{dish.price}</Paragraph>

              <Rate disabled defaultValue={dish.rating} allowHalf />

              <br />
              <br />

              <Button type="primary" block>
                Order Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default PopularDishes;