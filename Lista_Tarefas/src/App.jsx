import { useState, useEffect } from 'react'
import './App.css'
import minhaImagemLocal from './assets/background.png'

function App() {
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem('@minhas_tarefas');
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
  });
  
  const [input, setInput] = useState("");
  const [categoria, setCategoria] = useState("Pessoal");

  useEffect(() => {
    localStorage.setItem('@minhas_tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  function calcularProgresso(cat) {
    const tarefasDaCategoria = tarefas.filter(t => t.categoria === cat);
    if (tarefasDaCategoria.length === 0) return 0;

    const concluidas = tarefasDaCategoria.filter(t => t.concluida).length;
    return Math.round((concluidas / tarefasDaCategoria.length) * 100);
  }
  

  function adicionarTarefa() {
    if (input.trim() === "") return;

    const novaTarefa = {
      id: Date.now(),
      texto: input,
      concluida: false,
      categoria: categoria, 
      horario: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTarefas([...tarefas, novaTarefa]);
    setInput("");
  }

  function alternarConclusao(id) {
    const listaAtualizada = tarefas.map(tarefa => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida };
      }
      return tarefa;
    });
    setTarefas(listaAtualizada);
  }

  function deletarTarefa(id) {
    const listaFiltrada = tarefas.filter(tarefa => tarefa.id !== id);
    setTarefas(listaFiltrada);
  }

  return (
    <div className="layout-split">
      
      <div className="side-content">
        <div className="todo-box">
          <div className="header-info">
             <h1>Lista de Tarefas:</h1>
             <p className="data-hoje">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>

          {/* Seção das Barras de Progresso com Brilho Dourado */}
          <div className="progress-container">
            {['Pessoal', 'Trabalho', 'Estudo'].map(cat => {
              const porcentagem = calcularProgresso(cat);
              return (
                <div key={cat} className="progress-item">
                  <div className="progress-labels">
                    <span>{cat}</span>
                    <span>{porcentagem}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className={`progress-bar-fill fill-${cat.toLowerCase()} ${porcentagem === 100 ? 'brilho-dourado' : ''}`} 
                      style={{ width: `${porcentagem}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="input-group">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="O que vamos fazer hoje?"
            />
            
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="select-category">
              <option value="Pessoal">Pessoal</option>
              <option value="Trabalho">Trabalho</option>
              <option value="Estudo">Estudo</option>
            </select>

            <button className="btn-add" onClick={adicionarTarefa}>Add</button>
          </div>

          <ul className="task-list">
            {tarefas.map(tarefa => (
              <li key={tarefa.id} className={`task-item ${tarefa.concluida ? 'completed' : ''}`}>
                <div className="task-content">
                  <span className={`tag tag-${tarefa.categoria.toLowerCase()}`}>{tarefa.categoria}</span>
                  <p className="task-text">{tarefa.texto}</p>
                  <small className="task-time">{tarefa.horario}</small>
                </div>
                
                <div className="actions">
                  <button 
                    className="btn-check" 
                    onClick={() => alternarConclusao(tarefa.id)}
                  >
                    {tarefa.concluida ? "Voltar" : "OK"}
                  </button>

                  <button 
                    className="btn-del" 
                    onClick={() => deletarTarefa(tarefa.id)}
                  >
                    X
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="side-image">
        <img src={minhaImagemLocal} alt="ProjetoFolha"/>
      </div>

    </div>
  )
}

export default App
