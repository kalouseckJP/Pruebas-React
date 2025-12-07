import { NavLink } from "react-router";
import Card from "../components/Cards";

export default function Review() {
  const logo = new URL(
    "../assets/Ace_Combat_7_Skies_Unknown_logo.svg",
    import.meta.url
  ).href;
  const bg = new URL("../assets/background.png", import.meta.url).href;
  const captura1 = new URL(
    "../assets/502500_20250422220055_1.png",
    import.meta.url
  ).href;
  const captura2 = new URL(
    "../assets/502500_20250422221103_1.png",
    import.meta.url
  ).href;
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
      <div className="z-2 md:w-7/10 bg-black/80 flex flex-col items-center p-8">
        <Card className="p-2 mb-4 font-bold">
          Simple pagina, originalmente hecha en html puro, portado a react.
        </Card>
        <header className="w-full flex justify-between items-center py-4">
          <img src={logo} alt="logo" className="w-full brightness-1000" />
        </header>

        <div className="flex flex-col w-full gap-8 text-lg">
          <section>
            <h2 className="text-3xl font-bold mb-4">Ace Combat</h2>
            <p className="text-justify ">
              Ace Combat es una serie de videojuegos de aviación desarrollado
              por Bandai Namco. Es conocido por las historias que se desarrollan
              durante sus campañas, así como por su jugabilidad y sus gráficos.
              La serie ha evolucionado a lo largo de los años siempre
              manteniendo su esencia emocionante de combate aéreo.
            </p>
            <p className="text-justify mt-4">
              La serie ha evolucionado a lo largo de los años, con cada entrega
              introduciendo nuevos aviones, mecánicas de juego y entornos.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Ace Combat 7</h2>
            <p className="text-justify">
              <a
                href="https://www.bandainamcoent.com/es_mx/games/ace-combat-7"
                target="_blank"
                className="text-blue-400 hover:underline"
              >
                Ace Combat 7: Skies Unknown
              </a>{" "}
              es la última entrega de la serie Ace Combat y fue lanzado en enero
              de 2019 para PlayStation 4, Xbox One y Microsoft Windows.
            </p>
            <p className="text-justify mt-4">
              En Ace Combat 7 la historia ocurre en un mundo ficticio llamado
              Strangereal.
            </p>
            <p className="text-justify mt-4">
              El jugador toma el papel del piloto "Trigger" durante "La Guerra
              del Faro", una guerra entre la Federación Osean y el Reino de
              Erusea en el continente de Usea.
            </p>
            <p className="text-justify mt-4">
              Trigger es un piloto de Osean, un nuevo miembro del escuadron
              Fuerza de Paz de la Union Internacional (IUN-PKF).
            </p>
            <p className="text-justify mt-4">
              Durante la campaña el jugador consigue puntos que le permiten
              adquirir nuevos vehiculos y armamentos.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Imágenes</h2>
            <div className="flex flex-wrap md:flex-row flex-col w-full justify-evenly gap-4">
              <div className="flex flex-col items-center lg:w-[49%] w-full">
                <img src={captura1} alt="F-22A" className="w-full" />
                <label className="mt-2">
                  Captura del F-22A Representado en AC7
                </label>
              </div>

              <div className="flex flex-col items-center lg:w-[49%] w-full">
                <img src={captura2} alt="X-02S" className="w-full" />
                <label className="mt-2">
                  Captura del X-02S ficticio en AC7
                </label>
              </div>
            </div>
            <p className="text-justify mt-4">
              Ace Combat combina tanto vehiculos reales como ficticios
              utilizando modelos muy fieles a su contraparte real.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-2">Registro</h2>
            <p>
              Si quieres noticias sobre Ace Combat, puedes registrarte aqui!:
            </p>
            <div className="flex justify-center mt-3">
              <NavLink
                to="/Registro"
                className={
                  "text-base text-center w-40 h-8 rounded text-white bg-white/50 hover:bg-white/80 content-center"
                }
              >
                <span>Registro</span>
              </NavLink>
            </div>
          </section>
        </div>

        <footer className="mt-8">
          <p>© 2025. Imágenes capturadas dentro del juego</p>
        </footer>
      </div>
    </div>
  );
}
