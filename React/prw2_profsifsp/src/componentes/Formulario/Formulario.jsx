import React, { useState } from "react";
import "./Formulario.css";
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa/ListaSuspensa";
import Botao from "../Botao/Botao";

const Formulario = (props) => {

  const [nome, setNome] = useState('')
  const [titulo, setTitulo] = useState('')
  const [imagem, setImagem] = useState('')
  const [area, setArea] = useState('')

  const aoSalvar = (evento)=>{
    evento.preventDefault()
    props.aoProfCadastrado(
      {
        "nome" : nome,
        "titulo" : titulo,
        "imagem" : imagem,
        "area" : area
      }
    )
  }
  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <h2>Dados do professor: </h2>

        <CampoTexto label="Nome" placeholder="Digite seu nome" valor={nome} aoAlterado={valor =>setNome(valor)}/>
        <CampoTexto label="Título" placeholder="Digite seu titulo" valor={titulo} aoAlterado={valor =>setTitulo(valor)}/>
        <CampoTexto label="Imagem" placeholder="Digite o endereço de imagem" valor={imagem} aoAlterado={valor =>setImagem(valor)}/>
        <ListaSuspensa label="Áreas" itens={props.areas} valor={area} aoAlterado={valor=>setArea(valor)}/>
        <Botao texto="Criar Professor"/>

      </form>
    </section>
  );
};

export default Formulario;
