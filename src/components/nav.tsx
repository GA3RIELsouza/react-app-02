import { Link } from "react-router-dom"

export default function Nav() {
    return(
        <nav>
            <hr className="border border-1 border-white mb-2"></hr>
            <ul className="flex justify-center gap-10">
                <li className="px-2 py-1 hover:bg-gray-500"><Link to="/">Início</Link></li>
                <li className="px-2 py-1 hover:bg-gray-500">Sobre</li>
                <li className="px-2 py-1 hover:bg-gray-500">Serviços</li>
                <li className="px-2 py-1 hover:bg-gray-500"><Link to="/contact">Contatos</Link></li>
            </ul>
        </nav>
    )
}
