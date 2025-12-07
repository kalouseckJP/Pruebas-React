import Card from "../components/Cards"
/**
 * Pagina Inicial, pequeña explicacion de la pagina.
 * @returns 
 */
export default function Intro() {
    return (
        <Card className={'text-white p-2 self-center text-center text-2xl'}>
            <p>Pequeña pagina donde van cosas que he ido probando. <br />
            Nada impresionante, solo pequeños tests. <br />
            La sidebar tiene las redirecciones a otras areas.
            </p>
        </Card>
    )
}