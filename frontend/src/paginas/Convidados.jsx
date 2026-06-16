import { useState, useEffect } from "react";
import api from "../servicos/api.js";
import "../styles/convidados.css"

function Convidados(){

    const [infConvidados, setConvidados] = useState([]);

    const [formulario, setFormulario] = useState({nome: "", email: "", telefone: "", mesa: ""});
    const [idEmEdicao, setIdEmEdicao] = useState(null);
    const [busca, setBusca] = useState(" ");

    const listarConvidados = async () => {
        try{
            const resposta = await api.get("/convidados");
            setConvidados(resposta.data)
        } catch(err) {
            console.log(err)

        }
    };

    const deletarConvidado = async (id) => {
        try{
            await api.delete(`/convidados/${id}`)
            listarConvidados();
        }catch(err){
            console.log(err);
        }
    }

    const atualizarFormulario = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    }

    const cadastrarConvidado = async (e) => {
        e.preventDefault();
        try{
            if(idEmEdicao){
                await api.put(`/convidados/${idEmEdicao}`, formulario);
                setIdEmEdicao(null);
            }else{
                await api.post("/convidados/", formulario);    
            }
            
            listarConvidados();

            setFormulario({
                nome: "",
                email: "",
                telefone: "",
                mesa: ""
            })
        }catch(err){
            console.log(err)
        }
        
    }

    const carregarDadosEdicao = (Convidados) => {
        setFormulario({
            nome: Convidados.nome,
            email: Convidados.email,
            telefone: Convidados.telefone,
            mesa: Convidados.mesa,
        });

        setIdEmEdicao(Convidados.id)
    }

    const fazerCheckin = async (id) => {
        try{
            await api.put(`/convidados/checkin/${id}`);
            listarConvidados()
        }catch(err){
            console.log(err);
            alert(err.response.data)
        }
    }

    useEffect(()=>{
        listarConvidados()
    }, [])

    return(
        <div>

            <input 
            type="text"
            placeholder="Buscar Convidado..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)} />
            <form onSubmit={cadastrarConvidado}>
                <input 
                type="text"
                name="nome"
                placeholder="Nome"
                value={formulario.nome}
                onChange={atualizarFormulario} />
                
                <input 
                type="email"
                name="email"
                placeholder="Email"
                value={formulario.email}
                onChange={atualizarFormulario} />
                
                <input 
                type="text"
                name="telefone"
                placeholder="Telefone"
                value={formulario.telefone}
                onChange={atualizarFormulario} />
                
                <input 
                type="number"
                name="mesa"
                placeholder="Mesa"
                value={formulario.mesa}
                onChange={atualizarFormulario} />

                <button type="submit">{idEmEdicao ? "atualizar" : "cadastrar"}</button>
            </form>
            <h1>Lista de convidados</h1>
            {infConvidados
                .filter((convi) => convi.nome.toLowerCase().includes(busca.toLocaleLowerCase()))
                .map((convi)=>(
                <div className="containerConvidados" key={convi.id}>
                    <p><b>{convi.nome}</b></p>
                    <p>{convi.email}</p>
                    <p>Mesa: {convi.mesa}</p>

                    <button onClick={()=> deletarConvidado(convi.id)}>
                        Deletar
                    </button>

                    
                    <button onClick={()=> carregarDadosEdicao(convi)}>
                        Editar
                    </button>

                    <button onClick={()=> fazerCheckin(convi.id)}>
                        checkin
                    </button>

                    <p>Status:{convi.checkin ? "presente" : "não entrou"}</p>

                </div>
                
            ))}
            
        </div>
    )
}

export default Convidados