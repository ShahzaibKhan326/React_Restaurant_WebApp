import { Layout, Row, Col, Typography, Space } from "antd";

const { Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

function FooterSection() {
  return (
    <Footer
      style={{
        background: "#1f1f1f",
        color: "#ffffff",
        padding: "60px",
      }}
    >
      <Row gutter={40}>
        {/* Brand */}
        <Col span={8}>
          <Title level={3} style={{ color: "#fa8c16" }}>
            Foodie
          </Title>

          <Paragraph style={{ color: "#d9d9d9" }}>
            Serving delicious meals made with fresh ingredients.
            Your perfect place to enjoy food with family and friends.
          </Paragraph>
        </Col>

        {/* Quick Links */}
        <Col span={8}>
          <Title level={4} style={{ color: "#ffffff" }}>
            Quick Links
          </Title>

          <Space direction="vertical">
            <Text style={{ color: "#d9d9d9" }}>Home</Text>
            <Text style={{ color: "#d9d9d9" }}>Menu</Text>
            <Text style={{ color: "#d9d9d9" }}>About</Text>
            <Text style={{ color: "#d9d9d9" }}>Contact</Text>
          </Space>
        </Col>

        {/* Contact */}
        <Col span={8}>
          <Title level={4} style={{ color: "#ffffff" }}>
            Contact
          </Title>

          <Space direction="vertical">
            <Text style={{ color: "#d9d9d9" }}>
              📍 123 Food Street
            </Text>

            <Text style={{ color: "#d9d9d9" }}>
              📞 +1 234 567 890
            </Text>

            <Text style={{ color: "#d9d9d9" }}>
              ✉️ info@foodie.com
            </Text>
          </Space>
        </Col>
      </Row>

      <div
        style={{
          marginTop: 40,
          paddingTop: 20,
          borderTop: "1px solid #434343",
          textAlign: "center",
        }}
      >
        <Text style={{ color: "#8c8c8c" }}>
          © 2026 Foodie. All Rights Reserved.
        </Text>
      </div>
    </Footer>
  );
}

export default FooterSection;