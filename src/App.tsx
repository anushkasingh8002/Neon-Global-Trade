
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import ProductPortfolio from './components/sections/ProductPortfolio'
import ProcurementSolutions from "./components/sections/ProcurementSolutions";
import ProcurementNetwork from "./components/sections/ProcurementNetwork";
import DocumentationCompliance from "./components/sections/DocumentationCompliance";
import CustomsCompliance from "./components/sections/CustomsCompliance";
import QualityAssurance from "./components/sections/QualityAssurance";
import SupplyChainOperations from "./components/sections/SupplyChainOperations";
import HowItWorks from "./components/sections/HowItWorks";
import WarehousingDistribution from "./components/sections/WarehousingDistribution";
import GlobalBuyersSuppliers from "./components/sections/GlobalBuyersSuppliers";
import WhyChooseNeon from "./components/sections/WhyChooseNeon";
import TrustedWorldwide from "./components/sections/TrustedWorldwide";
import GlobalBusinessEnquiry from "./components/sections/GlobalBusinessEnquiry";

function App() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <ServicesSection />
        <ProductPortfolio />
        <ProcurementSolutions />
        <ProcurementNetwork />
        <DocumentationCompliance />
        <CustomsCompliance />
        <QualityAssurance />
        <SupplyChainOperations />
        <HowItWorks />
        <WarehousingDistribution />
        <GlobalBuyersSuppliers />
        <WhyChooseNeon />
        <TrustedWorldwide />
        <GlobalBusinessEnquiry />
      </main>

      <Footer />
    </>
  )
}

export default App
