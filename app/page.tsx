"use client";
import { useState } from "react";


function Login() {
  


  const [email, SetEmail] = useState("")
  const [senha, SetSenha] = useState("")

 

  return(


    <div className="bg-gray-200 grid justify-center h-200">

      <div className="grid justify-center mt-10 bg-white rounded-xl w-64 h-74">
      <h1 className="grid justify-center text-4xl text-blue-700 mt-2">Login</h1>

      <p className="mb-2 p-2 ">E-mail</p>

      <input className="mb-2 p-2 text-gray border-gray-300 border-1 rounded-full"
        type="email"
        value={email}
        onChange={(e) => SetEmail (e.target.value)}
        placeholder="Digite Seu email"
        />

      <p className="mb-2 p-2">Senha</p>

      <input className="mb-2 p-2 text-gray border-gray-300 border-1 rounded-full"
        type="password"
        value={senha}
        onChange={(e) => SetSenha (e.target.value)}
        placeholder="Digite sua senha"
        />


      <p className="mt-2">Email Digitado: {email} </p>

      </div>
    </div>

  );

}


function Produto(props: {nome: string, preco: number}) {

  function Mensagem() {
  alert("Voce selecionou " + props.nome)
}

  const [quantidade, Setquantidade] = useState(0);

  return(
    <div className=" bg-white rounded-xl p-2 ">
      
      <p className="text-xl py-5 ml-2">{props.nome}</p>

      <p className="text-purple-500 ml-2">R$ {props.preco}</p>

      <p className="py-5 ml-2">Quantidade {quantidade}</p>

      <p className="py-5 ml-2">Valor Total: R${quantidade * props.preco}</p>
      
      <div className ="grid gap-4 grid-cols-3">

      <button className="bg-green-700 text-white px-4 py-2 mt-4 hover:bg-green-900 rounded-full" onClick={() => Setquantidade(quantidade + 1)}>Comprar</button>

      <button className="bg-red-700 text-white px-4 py-2 mt-4 hover:bg-red-900 rounded-full" onClick={() => {
        if (quantidade> 0) {
        Setquantidade(quantidade - 1);
      }
      }}>Remover</button>

      <button className="bg-gray-700 text-white px-4 py-2 mt-4 hover:bg-gray-900 rounded-full" onClick={() => Setquantidade(0)}>Resetar</button>

      </div>


        </div>
  );
}



export default function Home() {
  const produtos = [
    {nome: "Mouse Gamer", preco: 150},
    {nome: "Teclado Mecanico", preco: 200},
    {nome: "Headset Gamer", preco: 300},
    {nome: "Monitor Gamer", preco: 900},
    {nome: "MousePad", preco: 80},
    {nome: "Webcam", preco: 200},
    {nome: "Cadeira Gamer", preco: 1200},
  ];


  return(
  <div className="flex flex-col gap-4">
    <div className="p-6 mb-8">
      <h1 className="text-2xl md:text-4xl font-bold text-blue-700">
        Minha loja de perifericos</h1>

      <p className="text-lg text-gray-500">
        Bem-vindo a nossa loja</p>

      <button className="bg-purple-600 font-bold text-white px-6 py-3 mt-4 hover:bg-purple-800 rounded-xl">
        Ver produtos</button>

    </div>


    <div className="bg-gray-200 p-6 border-2 border-gray-400 rounded-xl">
      <h2 className="text-2xl font-bold text-green-600">
        Produtos em Destaque</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mt-4">

      {produtos.map(produto =>(
        <Produto 
          
          key={produto.nome}
          nome={produto.nome}
          preco={produto.preco}

          />
      ))}

      </div>
    
    </div>
  
      <Login/>

  </div>
  );
}