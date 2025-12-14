import { useState } from "react";// Importa el Hook useState de React para gestionar el estado
import { useNavigate } from "react-router-dom";

/**
 * @file Login.tsx
 * @description Componente de función para el formulario de inicio de sesión.
 * Maneja la entrada del usuario, la comunicación con el backend para autenticación
 * y la gestión del token de sesión.
 */
export default function Login() {

    
  // Define el estado para almacenar el valor del campo de correo electrónico.
  // email: Valor actual del input.
  // setEmail: Función para actualizar el valor de email y re-renderizar el componente.
  const [email, setEmail] = useState("");


    // Define el estado para almacenar el valor del campo de contraseña.
  const [password, setPassword] = useState("");

  /* llamamos al hook para obtener la funcionde navegacion entre rutas*/
  const navigate = useNavigate();

  /**
   * Maneja el evento de envío del formulario (al pulsar "Entrar").
   * Es asíncrona porque realiza una operación de red (fetch).
   * @param {React.FormEvent} e - El objeto de evento sintético del formulario.
   */
  async function handleSubmit(e: React.FormEvent) {
    // Previene el comportamiento por defecto del formulario HTML (que recarga la página).
    e.preventDefault();

    // Realiza una solicitud HTTP POST al endpoint de login del backend.
    const response = await fetch("http://localhost:8000/auth/login", {
      method: "POST", // Método HTTP para enviar credenciales.
      headers: {
        // Indica al servidor que el cuerpo de la solicitud está en formato JSON.
        "Content-Type": "application/json",
      },

      // El cuerpo de la solicitud: convierte el objeto {email, password} a una cadena JSON.
      body: JSON.stringify({ email, password }),
    });


    // Verifica si la respuesta HTTP es exitosa (código de estado 2xx).
    if (!response.ok) {
        // Si la respuesta no es OK (ej. 401 Unauthorized), muestra un error al usuario.
      alert("Login incorrecto");
      // Detiene la ejecución de la función si hay un error.
      return;
    }


    // Si el login es exitoso:
    // Parsea la cadena de respuesta JSON a un objeto JavaScript.
    const data = await response.json();
    // Extrae el token de autenticación del cuerpo de la respuesta del servidor.
    const token = data.token;


    // Almacena el token de autenticación en el localStorage del navegador.
    // Este token se usará para autenticar futuras solicitudes (ej. a /boards).
    localStorage.setItem("token", token);


    // Redirecciona al usuario a la página de tableros (/boards) con la funcion de navegacion
    navigate("/board");
  }

  return (
    <div style={{ maxWidth: 300, margin: "auto", padding: 20 }}>
      <h2>Login</h2>


        {/* El formulario llama a handleSubmit cuando se envía.
        Esto previene la recarga de la página gracias a e.preventDefault(). 
        */}
      <form onSubmit={handleSubmit}>
        {/* Campo de Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}  // El valor es controlado por el estado 'email'
          // Cuando el valor cambia, actualiza el estado 'email'
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />
        
        {/* Campo de Contraseña */}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}  // El valor es controlado por el estado 'password'
          // Cuando el valor cambia, actualiza el estado 'password'
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />
        {/* Botón de envío. type="submit" es lo que dispara el evento onSubmit. */}
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}
