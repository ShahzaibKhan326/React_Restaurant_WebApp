import { Button, Space, Typography } from "antd";

const { Title, Paragraph } = Typography;

function Reservation() {
  return (
    <div
      style={{
        padding: "100px 60px",
        background: "#fa8c16",
        textAlign: "center",
      }}
    >
      <Space direction="vertical" size="large">
        <Title
          level={2}
          style={{
            color: "#fff",
            margin: 0,
          }}
        >
          Reserve Your Table Today
        </Title>

        <Paragraph
          style={{
            color: "#fff",
            fontSize: "18px",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          Enjoy freshly prepared meals with your family and friends.
          Book your table now and experience delicious food in a warm,
          welcoming atmosphere.
        </Paragraph>

        <Button
          type="primary"
          size="large"
          ghost
        >
          Book a Table
        </Button>
      </Space>
    </div>
  );
}

export default Reservation;