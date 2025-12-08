import { useEffect, useState } from "react";
import Card from "../components/Cards";
import CardButton from "../components/CardButton";

export default function WarThunder() {
  // Carga de las imágenes
  const modules = import.meta.glob("../assets/flag*.png", { eager: true });
  const images = Object.values(modules).map((m) => m.default);

  // Cartas de rangos
  const RANGOS = 11;
  const RANGOS_2 = ["0", "3", "7"];

  const [selected, setSelected] = useState([]);
  const [filters, setFilters] = useState({
    naciones: true,
    rangos: true,
  });

  const isSelected = (id) => selected.includes(id);

  function toggleTop(groupIndex) {
    const parentId = `${groupIndex + 1}`; // "1".."11"
    const childIds = RANGOS_2.map((lab) => `${groupIndex + 1}-${lab}`);

    setSelected((prev) => {
      const parentActive = prev.includes(parentId);
      const allChildrenActive = childIds.every((id) => prev.includes(id));

      if (parentActive || allChildrenActive) {
        return prev.filter((id) => ![parentId, ...childIds].includes(id));
      }

      return Array.from(new Set([...prev, parentId, ...childIds]));
    });
  }

  function toggleChild(groupIndex, childLabel) {
    const parentId = `${groupIndex + 1}`;
    const childId = `${groupIndex + 1}-${childLabel}`;
    const siblingIds = RANGOS_2.map((lab) => `${groupIndex + 1}-${lab}`);

    setSelected((prev) => {
      const toggled = prev.includes(childId)
        ? prev.filter((id) => id !== childId)
        : [...prev, childId];

      const allChildrenActive = siblingIds.every((id) => toggled.includes(id));
      const result = toggled.filter(Boolean);

      if (allChildrenActive) {
        if (!result.includes(parentId)) result.push(parentId);
      } else {
        if (result.includes(parentId)) {
          return result.filter((id) => id !== parentId);
        }
      }

      return result;
    });
  }

  function toggleNacion(index) {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }

  function handleCheckbox(e) {
    const { name, checked } = e.target;
    setFilters((prev) => ({ ...prev, [name]: checked }));
  }

  function selectRand() {
    if (!filters.naciones && !filters.rangos) return;

    const tries = Math.floor(Math.random() * 10);
    for (let t = 0; t < tries; t++) {
      if (filters.rangos) {
        const grp = Math.floor(Math.random() * RANGOS);

        const pickParent = Math.random() < 0.1;
        if (pickParent) {
          toggleTop(grp);
        } else {
          const childLabel =
            RANGOS_2[Math.floor(Math.random() * RANGOS_2.length)];
          toggleChild(grp, childLabel);
        }
      }
      if (filters.naciones) {
        const random = Math.floor(Math.random() * images.length);
        toggleNacion(random);
      }
    }
  }

  function clearAll() {
    setSelected("");
  }

  return (
    <div className="flex flex-col items-center text-white">
      <div className="flex md:flex-row flex-col">
        <h1 className="text-white text-2xl font-bold text-center">
          Seleccionador de batalla para
          <br />
          War Thunder
        </h1>
      </div>

      <Card className="p-2 m-2">
        <p className="text-justify">
          Proyecto simple. La intención es utilizarlo en conjunto con{" "}
          <a
            href="http://warthunder.com/en"
            target="_blank"
            className="underline text-blue-600 hover:text-blue-800 visited:text-purple-600"
          >
            War Thunder
          </a>
          , su función es simplemente apoyar a la hora de decidir el rango de
          batalla que se va a jugar. <br />
          Las checkbox deciden que elementos seran elegidos al azar. Tambien se
          pueden seleccionar elementos manualmente.
        </p>
      </Card>
      {filters.naciones}
      <div className="md:flex h-fit columns-2 flex-wrap justify-center">
        {images.map((src, i) => (
          <button
            type="button"
            key={i}
            className="rounded-xl"
            onClick={() => toggleNacion(i)}
          >
            <CardButton highlighted={selected.includes(i)}>
              <img src={src} alt={`flag-(${i})`} className="p-2 m-1" />
            </CardButton>
          </button>
        ))}
      </div>

      <div className="md:flex h-fit max-w-full md:flex-wrap md:justify-center grid grid-cols-2 select-none">
        {Array.from({ length: RANGOS }).map((_, i) => {
          const parentId = `${i + 1}`;
          const parentActive = isSelected(parentId);

          return (
            <div
              key={i}
              className={`rounded-md m-1 p-2 flex flex-col items-center ${
                parentActive ? "bg-amber-300" : "bg-gray-800"
              }`}
            >
              <button
                onClick={() => toggleTop(i)}
                className={`cursor-pointer px-2 rounded-md ${
                  parentActive
                    ? "bg-amber-300 hover:bg-amber-500 text-black"
                    : "hover:bg-amber-300 hover:text-black"
                }`}
              >
                {i + 1}
              </button>

              <div className="flex flex-row mt-1">
                {RANGOS_2.map((lab) => {
                  const id = `${i + 1}-${lab}`;
                  const active = isSelected(id);

                  return (
                    <button
                      key={id}
                      onClick={() => toggleChild(i, lab)}
                      className={`mx-1 px-1 cursor-pointer rounded-md ${
                        active
                          ? "bg-amber-300 hover:bg-amber-500 text-black"
                          : "hover:bg-amber-300 hover:text-black"
                      }`}
                    >
                      {i + 1}.{lab}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Card className="flex flex-col self-center items-center">
        <h1 className="text-gray-300">Selección</h1>
        <div>
          <input
            type="checkbox"
            name="naciones"
            id="naciones"
            checked={filters.naciones}
            onChange={handleCheckbox}
          />
          <label htmlFor="naciones" className="text-gray-300 select-none">
            {" "}
            Naciones
          </label>
        </div>
        <div>
          <input
            type="checkbox"
            name="rangos"
            id="rangos"
            checked={filters.rangos}
            onChange={handleCheckbox}
          />
          <label htmlFor="rangos" className="text-gray-300 select-none">
            {" "}
            Rangos
          </label>
        </div>
        <div>
          <button
            className="text-gray-300 p-4 border border-gray-600 rounded-xl hover:bg-gray-600 m-4"
            onClick={selectRand}
          >
            Al azar
          </button>
          <button
            className="text-gray-300 p-4 border border-gray-600 rounded-xl hover:bg-gray-600 m-4"
            onClick={clearAll}
          >
            Limpiar
          </button>
        </div>
      </Card>
    </div>
  );
}
