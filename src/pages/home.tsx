import { FaReact, FaRocket } from "react-icons/fa"
import { FcIdea } from "react-icons/fc"

export default function Home() {
    return(
        <>
            <div className="
                bg-white
                shadow-x1
                rounded-2xl
                p-10
                max-w-2x1
                text-center">
                <FaReact className="w-16 h-16 text-blue-500 animate-spin mx-auto my-5" />

                <div className="flex gap-5">
                    <FcIdea />
                    <h1 className="text-xl font-bold text-shadow-lg">
                        Bem-vindo REACT + VITE + TAILWINDCSS
                    </h1>
                    <FcIdea />
                </div>
                

                <p className="text-sm mt-10">
                    Página web interativa e responsiva
                </p>

                <hr className="border-1 w-full"></hr>

                <p className="text-sm mt-10">
                    Quer saber como tudo funciona?
                </p>

                <button className="
                    flex
                    items-center
                    justify-center
                    gap-3
                    border-2
                    rounded-lg
                    px-6
                    py-4
                    mt-2
                    mx-auto
                    bg-red-500
                    text-white
                    hover:bg-red-900
                    shadow-md
                    transition transform hover:scale-105">
                    <FaRocket /> Clique aqui
                </button>
            </div>
        </>
    )
}
