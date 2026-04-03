import Banner from "../shoppingfolder/components/Banner";
import Collections from "../shoppingfolder/components/Collections";
import Footer from "../shoppingfolder/components/Footer";
import Header from "../shoppingfolder/components/Header";
import { useState } from "react";
import { Gents, Ladies } from "../shoppingfolder/data";
import WomenCollection from "../shoppingfolder/components/WomenCollection";

const MainPage = () => {
  const [gentsCategory, setGentsCategory] = useState(Gents);
  const [ladiesCategory, setLadiesCategory] = useState(Ladies);

  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsCategory={gentsCategory} />
      <WomenCollection ladiesCategory={ladiesCategory} />
      <Footer />
    </div>
  );
};

export default MainPage;