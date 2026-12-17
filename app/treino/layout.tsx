import Link from "next/link";

export default function TreinoLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>

            <div className="flex gap-5 mb-5">
                <Link href="/">
                    Início da loja
                </Link>

                <Link href="/treino">
                    Laboratorio
                </Link>

                <Link href="/treino/admin">
                    Painel Adiministrativo
                </Link>
            </div>

            <h1>Laboratório de Autenticação</h1>
            {children}
            <p>Área de treinamento individual</p>
        </div>


    );
}