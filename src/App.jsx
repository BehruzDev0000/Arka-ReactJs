import Advantage from "./modules/adventage/adventage"
import Companies from "./modules/companies/companies"
import Header from "./modules/header/header"
import Hero from "./modules/hero/hero"
import Products from "./modules/products/products"
import Workflow from "./modules/workflows/workflow"

function App() {
  return <>
    <Header/>
    <main>
        <Hero/>
        <Companies/>
        <Products/>
        <Workflow/>
        <Advantage/>
    </main>
  </>
}

export default App
