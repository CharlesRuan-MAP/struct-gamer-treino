export default function TreinoLayout({ children }: { children: React.ReactNode}) {
    return (
        <div>
            <h1>Laboratório de Autenticação</h1>
            {children}
            <p>Área de treinamento individual</p>
        </div>
    );
}