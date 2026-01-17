import Companies from "./modules/companies/companies";
import Header from "./modules/header/header";
import Hero from "./modules/hero/hero";
import Products from "./modules/products/products";
import WorkFlow from "./modules/workflow/workflow";
import Advantage from "./modules/advantage/advantage";

function App() {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Companies/>
        <Products/>
        <WorkFlow/>
        <Advantage/>
      </main>
    </>
  );
}

export default App;
