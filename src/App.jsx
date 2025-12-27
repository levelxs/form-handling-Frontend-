import {BrowserRouter as Router ,Routes, Route } from "react-router-dom";
import FormPage from "./pages/FormPage";
import DataPage from "./pages/DataPage";


function App() {
  return (

    <Router>
      <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/data" element={<DataPage />} />
    </Routes>
    </Router>
  );
}

export default App;
