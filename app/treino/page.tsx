import Botao from "./Botao";
import Caixa from "./Caixa";

export default function Treino(){
    const mensagem = "Estudando Autenticacao"

    return(

        <div>
            <h1>{mensagem}</h1>
            <Botao />
            <Caixa>
                <h1>Loja</h1>
                <p>Mouse Gamer 150 reais</p>
            </Caixa>
           
            <Caixa>
                <button>Comprar Agora</button>
            </Caixa>
        </div>

    );
}