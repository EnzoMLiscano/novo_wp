import Convidados from "./paginas/Convidados.jsx";
import Login from "./paginas/Login.jsx";
function App() {

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login/>}>
            
        </Route>

        <Route
          path="/admin"
          element={<Convidados/>}>
            
        </Route>
        
        <Route
          path="/cerimonialista"
          element={<Cerimonialista/>}>
            
        </Route>
      
      </Routes>
    </BrowserRouter>  
  );
}

export default App
