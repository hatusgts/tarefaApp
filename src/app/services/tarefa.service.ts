import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [
    {
      id: 1,
      titulo: "Estudar Angular",
      descricao: "Revisar material de Data Binding",
      categoria: "Estudos",
      prioridade: "Alta",
      concluida: false,
      dataCriacao: new Date("2024-04-20")
    },
    {
      id: 2,
      titulo: "Fazer compras",
      descricao: "Arroz, feijão, café",
      categoria: "Pessoal",
      prioridade: "Média",
      concluida: true,
      dataCriacao: new Date("2024-04-21"),
      dataConclusao: new Date("2024-04-22")
    },
    {
      id: 3,
      titulo: "Reunião com time",
      descricao: "Daily às 10h",
      categoria: "Trabalho",
      prioridade: "Alta",
      concluida: false,
      dataCriacao: new Date("2024-04-23")
    },
    {
      id: 4,
      titulo: "Ler documentação TypeScript",
      descricao: "Capítulos 5 e 6",
      categoria: "Estudos",
      prioridade: "Baixa",
      concluida: false,
      dataCriacao: new Date("2024-04-24")
    },
    {
      id: 5,
      titulo: "Ligar para dentista",
      descricao: "Agendar consulta",
      categoria: "Pessoal",
      prioridade: "Média",
      concluida: false,
      dataCriacao: new Date("2024-04-25")
    }
  ];

  private tarefasSubject = new BehaviorSubject<Tarefa[]>(this.tarefas);

  getTarefas(): Observable<Tarefa[]> {
    return this.tarefasSubject.asObservable();
  }

  getTarefaById(id: number): Tarefa | undefined {
    return this.tarefas.find(t => t.id === id);
  }

  adicionarTarefa(tarefa: Omit<Tarefa, 'id' | 'dataCriacao'>): void {
    const novaTarefa: Tarefa = {
      ...tarefa,
      id: this.gerarId(),
      dataCriacao: new Date()
    };
    this.tarefas.push(novaTarefa);
    this.atualizarLista();
  }

  atualizarTarefa(id: number, atualizacao: Partial<Tarefa>): void {
    const index = this.tarefas.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tarefas[index] = { ...this.tarefas[index], ...atualizacao };
      if (atualizacao.concluida === true) {
        this.tarefas[index].dataConclusao = new Date();
      } else if (atualizacao.concluida === false) {
        delete this.tarefas[index].dataConclusao;
      }
      this.atualizarLista();
    }
  }

  excluirTarefa(id: number): void {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
    this.atualizarLista();
  }

  alternarConcluida(id: number): void {
    const tarefa = this.getTarefaById(id);
    if (tarefa) {
      this.atualizarTarefa(id, { concluida: !tarefa.concluida });
    }
  }

  private gerarId(): number {
    return this.tarefas.length > 0 ? Math.max(...this.tarefas.map(t => t.id)) + 1 : 1;
  }

  private atualizarLista(): void {
    this.tarefasSubject.next([...this.tarefas]);
  }
}
