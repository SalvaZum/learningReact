import { Link } from "../salva-router/Link.jsx"

export default function About(){
    return(
        <>
            <section>
                <h1>Esta es el sobre mi</h1>
                <Link path='/'>Ir al home</Link>
            </section>
        </>
    )
}