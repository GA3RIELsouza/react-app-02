export default function Home() {
    return(
        <main
            className="flex flex-col items-center text-center py-8 bg-gradient-to-r from-red-400 to-purple-400 min-h-screen">

            <h1 className="text-xl font-bold text-shadow-lg">
                Bem-vindo REACT + VITE + TAILWINDCSS
            </h1>

            <p className="text-sm mt-10">
                Página web interativa e responsiva
            </p>

            <hr className="border-1 w-full"></hr>

            <p className="text-sm mt-10">
                Quer saber como tudo funciona?
            </p>

            <label className="border-2 rounded-lg px-2 py-1 mt-2 bg-red-500 text-black">
                Clique aqui
            </label>
        </main>
    )
}
