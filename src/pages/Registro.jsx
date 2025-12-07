import Card from "../components/Cards";
import { NavLink } from "react-router";

export default function Registro() {
  const logo = new URL(
    "../assets/Ace_Combat_7_Skies_Unknown_logo.svg",
    import.meta.url
  ).href;
  const bg = new URL("../assets/background.png", import.meta.url).href;
  return (
    <div className="min-h-screen w-full flex justify-center items-center text-white font-sans">
      <div
        className="fixed w-full h-full inset-0 z-1 brightness-50"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      ></div>
      <div className="z-2 w-[70%] max-w-[1200px] bg-black/80 flex flex-col items-center p-20 md:p-6">
        <Card className="p-2 mb-4 font-bold">
            Esta parte no hace nada, es simplemente un formulario.
        </Card>
        <header className="w-full flex justify-between items-center mb-6">
          <img src={logo} alt="logo" className="w-full brightness-1000" />
        </header>

        <form
          action="registro.php"
          method="POST"
          className="flex flex-col w-1/2 md:w-full"
        >
          <h2 className="text-3xl font-bold mb-4">Registro</h2>

          <label>Nombre:</label>
          <input
            type="text"
            name="nombre"
            placeholder="Trigger"
            required
            className="w-full p-2 my-2 rounded bg-white/50 text-white focus:bg-white/80 focus:text-black outline-none"
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Trigger@IUN-PKF.os"
            required
            className="w-full p-2 my-2 rounded bg-white/50 text-white focus:bg-white/80 focus:text-black outline-none"
          />

          <label>Fecha de nacimiento:</label>
          <input
            type="date"
            name="fecha-nacimiento"
            max="2025-04-24"
            required
            className="w-full p-2 my-2 rounded bg-white/50 text-white focus:bg-white/80 focus:text-black outline-none"
          />

          <label>Género:</label>
          <select
            name="generos"
            required
            className="w-full p-2 my-2 rounded bg-white/50 text-white focus:bg-white/80 focus:text-black outline-none"
          >
            <option value="" disabled selected>
              Selecciona tu género
            </option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
            <option value="otro">Otro</option>
            <option value="prefiero-no-decirlo">Prefiero no decirlo</option>
          </select>

          <label>Interés:</label>
          <div className="flex flex-col gap-1 mb-3">
            <label>
              <input type="radio" name="interes" value="noticias" required />{" "}
              Noticias
            </label>
            <label>
              <input type="radio" name="interes" value="eventos" required />{" "}
              Eventos
            </label>
            <label>
              <input
                type="radio"
                name="interes"
                value="actualizaciones"
                required
              />{" "}
              Actualizaciones
            </label>
            <label>
              <input type="radio" name="interes" value="novedades" required />{" "}
              Novedades
            </label>
            <label>
              <input type="radio" name="interes" value="otros" required /> Otros
            </label>
          </div>

          <label>¿Cómo encontraste nuestro sitio?</label>
          <textarea
            name="otros"
            rows="4"
            placeholder="Es parte del proceso formal de transferencia en IUN-PKF"
            required
            className="w-full p-2 my-2 rounded bg-white/50 text-white focus:bg-white/80 focus:text-black outline-none"
          />

          <label className="flex items-center gap-2 my-1">
            <input type="checkbox" name="terminos" required /> Acepto los
            términos y condiciones
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" name="politica" required /> Acepto la
            política de privacidad
          </label>

          <div className="mt-4 flex flex-col items-center gap-3">
            <input
              type="submit"
              value="Enviar"
              className="w-40 h-9 rounded bg-white/50 hover:bg-white/80 cursor-pointer"
            />
            <NavLink
                to='/Review'
                className={"text-center w-40 h-8 rounded content-center text-white bg-white/50 hover:bg-white/80"}
              >
                <span>Atrás</span>
              </NavLink>
          </div>
        </form>

        <footer className="mt-6">
          <p>© 2025. Imágenes capturadas dentro del juego</p>
        </footer>
      </div>
    </div>
  );
}
