import { Outlet } from "react-router-dom";
import Container from "../components/common/Container";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#f5f7fb] py-6">
      <Container>
        <Outlet />
      </Container>
    </div>
  );
};

export default MainLayout;