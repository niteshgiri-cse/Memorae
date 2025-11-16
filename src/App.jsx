 import {Route, Routes}from"react-router-dom"
 import Home from "./pages/Home/Home";

import Dashboard from "./pages/Dashboard/Dashboard";
import Pricing from "./pages/MemoraeLanding/BenefitsSection/Pricing";
import Footer from "./components/Footer";
import MemoraeLogin from "./pages/Login/MemoraeLogin";

function App() {
  return (<>

<Routes>
  <Route index element={<Dashboard/>}/>
    <Route path="/login" element={<MemoraeLogin/>}/>
        <Route path="/pricing" element={<Pricing/>}/>

</Routes>
<Footer/>

</>

  )

}

export default App;
