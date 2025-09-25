import React, { useEffect, useState } from "react";
import './TodoList.css';
import Icone from './assets/imagemspam.png';
import Vassoura from './assets/vassoura2.png';

function TodoList() {

    const [lista, setLista] = useState(() => {
        const listaStorage = localStorage.getItem('Lista');
        return listaStorage ? JSON.parse(listaStorage) : [];
    });
    const [novoItem, setNovoItem] = useState("");
    const [carregando, setCarregando] = useState(false);


    useEffect(() => {
        localStorage.setItem('Lista', JSON.stringify(lista));
    }, [lista])


    function adicionaItem(form) {
        form.preventDefault();
        if (!novoItem) {
            return;
        }
        setLista([...lista, { text: novoItem, isCompleted: false }])
        setNovoItem("");
        document.getElementById('input-entrada').focus()
    }

    function clicou(index) {
        const listaAux = [...lista];
        listaAux[index].isCompleted = !listaAux[index].isCompleted;
        setLista(listaAux);
    }

    function deleta(index) {
        const listaAux = [...lista];
        listaAux.splice(index, 1);
        setLista(listaAux);

    }

    function deletaTudo() {
        setCarregando(true);
        setTimeout(() => {
            setLista([]);
            setCarregando(false);
        }, 1000); // 1 segundo de "limpeza"
    }

    return (
        <div>
            <h1>Lista de Tarefas</h1>
            <form onSubmit={adicionaItem} >
                <input id="input-entrada"
                    type="text"
                    value={novoItem}
                    onChange={(e) => setNovoItem(e.target.value)}
                    placeholder="Adicione uma tarefa"
                />
                <button className="add" type="submit">Adicionar</button>
            </form>

            <div className={`loading-overlay ${carregando ? "ativo" : ""}`}>
                <img src={Vassoura} alt="Vassoura limpando" className="vassoura-img" />
                <div className="texto-loading">Limpando...</div>
            </div>



            <div className="listaTarefas">
                <div style={{ textAlign: "center" }}>
                    {
                        lista.length < 1
                            ?
                            <div> <h3 style={{ color: "white", fontFamily: "'Robot', sans-serif", opacity: "40%" }}>Ops! Sua lista está vazia.</h3>
                                <img className="icone-central" src={Icone} />
                            </div>
                            :
                            lista.map((item, index) => (
                                <div
                                    key={index}
                                    className={item.isCompleted ? "item completo" : "item"}
                                >
                                    <span onClick={() => { clicou(index) }} >{item.text}</span>
                                    <button className="del" onClick={() => { deleta(index) }} >Deletar</button>
                                </div>))

                    }

                </div>
            </div>

            {
                lista.length > 0 &&
                <button className="deleteAll" onClick={() => { deletaTudo() }}> Deletar Todas </button>

            }
            <footer style={{ textAlign: "center", marginTop: "40px", color: "#aaa", fontSize: "14px", opacity: "30%" }}>
                &copy; {new Date().getFullYear()} Sarah Bomfim. Todos os direitos reservados.
            </footer>

        </div>

    )

}


export default TodoList;