import { Menu, Button, Flex } from "antd";

function Navbar() {
  return (
    <Flex
      justify="space-between"
      align="center"
      style={{ height: "64px" }}
    >
      <h2
        style={{
          color: "#fa8c16",
          margin: 0,
        }}
      >
        Foodie
      </h2>

      <Menu
        mode="horizontal"
        selectable={false}
        items={[
          {
            key: "1",
            label: "Home",
          },
          {
            key: "2",
            label: "Menu",
          },
          {
            key: "3",
            label: "About",
          },
          {
            key: "4",
            label: "Contact",
          },
        ]}
      />

      <Button type="primary" size="large">
        Book Table
      </Button>
    </Flex>
  );
}

export default Navbar;