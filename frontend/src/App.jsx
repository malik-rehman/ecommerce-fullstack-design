import { BrowserRouter, Routes, Route } from "react-router-dom";

import BlockItemGroup1 from "./Components/HomepageComp/BlockItemGroup1";
import BlockItemGroup2 from "./Components/HomepageComp/BlockItemGroup2";
import Newsletter from "./Components/HomepageComp/Newsletter";
import SectionCountry from "./Components/HomepageComp/SectionCountry";
import SectionInquiry from "./Components/HomepageComp/SectionInquiry";
import SectionMain from "./Components/HomepageComp/SectionMain";
import SectionRecommend from "./Components/HomepageComp/SectionRecommend";
import SectionSale from "./Components/HomepageComp/SectionSale";
import Services from "./Components/HomepageComp/Services";

// import Sidebar from "./Components/ProductListPage/Sidebar";
import CatalogPage from "./Components/ProductListPage/CatalogPage";

function App() {
  return (
    <Routes>
      {/* ✅ Homepage */}
      <Route
        path="/"
        element={
          <>
            <SectionMain />
            <SectionSale />
            <BlockItemGroup1 />
            <BlockItemGroup2 />
            <SectionInquiry />
            <SectionRecommend />
            <Services />
            <SectionCountry />
            <Newsletter />
            
          </>
        }
      />

      {/* ✅ Sidebar page (ONLY sidebar) */}
      <Route path="/sidebar" element={<CatalogPage />} />
    </Routes>
  );
}

export default App;
