import { Link } from "../salva-router/Link.jsx"

export default function Home(){

    return(
        <>
            <section>
                <h1>Esta es la home</h1>
                <Link path='/about'>Ir al about</Link>
            </section>
        </>
    )
}