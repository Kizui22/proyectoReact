import { useState } from "react";
import {useNavigate} from 'react-router-dom';
import { authUserApi } from "./api/auth.api.js";

export const LoginPage = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();
        console.log("Usuario:", username , "Contraseña :", password);

        if (!username || !password) {
            alert("Por favor ingresa usuario y contraseña");
            return;
        }

        try {
         const credentials = { username, password};
         const result = await authUserApi(credentials);
        
        
        localStorage.setItem("token", result.token);
        navigate("/");
        

    } catch (error) {
        alert(error.message);
        
    }
    }



    return (
        <div className="bg-light d-flex align-items-center justify-content-center vh-100">

  <div className="card shadow p-4" style={{ width: '350px' , maxWidth: '400' , borderRadius: '1rem' }}>
    <h3 className="text-center mb-4">Iniciar Sesión</h3>

    <form onSubmit={handleLogin}>
      
      <div className="mb-3">
        <label for="usuario" className="form-label">Usuario</label>
        <input type="text" className="form-control unsername" id="usuario" placeholder="Ingresa tu usuario" required onChange={event => setUsername(event.target.value)}/>
      </div>

      
      <div className="mb-3">
        <label for="contrasena" className="form-label">Contraseña</label>
        <input type="password" className="form-control password" id="contrasena" placeholder="Ingresa tu contraseña" required onChange={event => setPassword(event.target.value)} />
      </div>

      
      <div className="d-grid">
        <button type="submit" id="btn_submit" class="btn btn-primary">Ingresar</button>
      </div>
    </form>

    
    <p className="text-center mt-3 mb-0">
      <a href="#" class="text-decoration-none">¿Olvidaste tu contraseña?</a>
    </p>
  </div>

  

  <script src="login.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</div>
    )
}
        