import { Layout } from "antd";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import PopularDishes from "./components/PopularDishes.jsx/PopularDishes";
import About from "./components/About/About";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Testimonials from "./components/Testimonials/Testimonials";
import Reservation from "./components/Reservation/Reservation";
import FooterSection from "./components/Footer/Footer";

const { Header, Content } = Layout;

function App() {
  return (
    <Layout>
      <Header
        style={{
          background: "#fff",
          padding: "0 60px",
        }}
      >
        <Navbar />
      </Header>

      <Content>
        <Hero />
        <PopularDishes />
        <WhyChooseUs />
        <About />
        <Testimonials />
        <Reservation />
      </Content>
      <FooterSection/>
    </Layout>
  );
}

export default App;