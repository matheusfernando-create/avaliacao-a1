import axios from "axios";
import { useState } from "react";
import { Chamado } from "../../models/Chamado";


function CadastrarChamado(){
    const [descricao, setDescricao] = useState("");

    function submeterChamado(e : any){
        e.preventDefault();
        enviarChamadoAPI(); 
    }

    async function enviarChamadoAPI() {
        const chamado : Chamado = {
            descricao
        }
    

        try {
            const reposta = await axios.post("http://localhost:5000/api/chamado/cadastrar", chamado);
            console.log(reposta.data);
        } catch(error) {
            console.log(error);
        }
    }

    return(
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Cadastrar Chamado</h1>
                <div>
                    <label>Descrição</label>
                    <input type="text" onChange={(e) => setDescricao(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarChamado;