import { useState } from "react";
import Header             from "./components/Header";
import TabBar             from "./components/TabBar";
import Footer             from "./components/Footer";
import MedicineAdvisor    from "./pages/MedicineAdvisor";
import MedicineInfo       from "./pages/MedicineInfo";
import PrescriptionUpload from "./pages/PrescriptionUpload";
import FindMedicineOnline from "./pages/FindMedicineOnline";
import TopDoctors         from "./pages/TopDoctors";
import "./styles/global.css";

const PAGES = [MedicineAdvisor, MedicineInfo, PrescriptionUpload, FindMedicineOnline, TopDoctors];

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const ActivePage = PAGES[activeTab];
  return (
    <div style={{ minHeight: "100vh", paddingBottom: 40 }}>
      <Header />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "24px 24px 0" }}>
        <div key={activeTab} className="fade-in"><ActivePage /></div>
      </main>
      <Footer />
    </div>
  );
}
export default App;
