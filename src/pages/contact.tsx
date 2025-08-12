export default function Contact() {
    return(
        <main
            className="flex flex-col items-center text-center py-8 bg-gradient-to-r from-red-400 to-purple-400 min-h-screen">

            <h1 className="text-xl font-bold text-shadow-lg">
                Entre em contato conosco
            </h1>

            <p className="text-sm mt-10">
                Será um prazer responder suas perguntas
            </p>

            <hr className="border-1 w-full"></hr>

            <p className="text-sm mt-10">
                Digite sua pergunta abaixo:
            </p>

            <input type="text" className="border-2 rounded-lg px-2 py-1 mt-2 bg-red-500 text-black"></input>
        </main>
    )
}
