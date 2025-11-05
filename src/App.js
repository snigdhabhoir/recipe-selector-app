import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import RecipePage from "./pages/RecipePage";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [category, setCategory] = useState("");

  const navigate = (cat) => {
    setCategory(cat);
    setPage("RecipePage");
  };

  const goBack = () => {
    setPage("Dashboard");
    setCategory("");
  };

  return (
    <>
      {page === "Dashboard" && <Dashboard navigate={navigate} />}
      {page === "RecipePage" && <RecipePage category={category} goBack={goBack} />}
    </>
  );
}

export default App;
