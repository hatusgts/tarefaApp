import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa, CATEGORIAS, PRIORIDADES } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-lista',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './tarefa-lista.component.html',
  styleUrls: ['./tarefa-lista.component.css']
})
export class TarefaListaComponent implements OnInit {
  tarefas: Tarefa[] = [];
  tarefasFiltradas: Tarefa[] = [];
  
  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;

  filtroBusca: string = '';
  filtroCategoria: string = '';
  filtroPrioridade: string = '';
  filtroStatus: string = 'todas';

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.tarefaService.getTarefas().subscribe(tarefas => {
      this.tarefas = tarefas;
      this.aplicarFiltros();
    });
  }

  aplicarFiltros(): void {
    this.tarefasFiltradas = this.tarefas.filter(tarefa => {
      const matchBusca = this.filtroBusca === '' || 
        tarefa.titulo.toLowerCase().includes(this.filtroBusca.toLowerCase()) || 
        (tarefa.descricao && tarefa.descricao.toLowerCase().includes(this.filtroBusca.toLowerCase()));
        
      const matchCategoria = this.filtroCategoria === '' || tarefa.categoria === this.filtroCategoria;
      const matchPrioridade = this.filtroPrioridade === '' || tarefa.prioridade === this.filtroPrioridade;
      
      let matchStatus = true;
      if (this.filtroStatus === 'pendentes') matchStatus = !tarefa.concluida;
      if (this.filtroStatus === 'concluidas') matchStatus = tarefa.concluida;

      return matchBusca && matchCategoria && matchPrioridade && matchStatus;
    });
  }

  alternarStatus(id: number): void {
    this.tarefaService.alternarConcluida(id);
  }

  excluirTarefa(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      this.tarefaService.excluirTarefa(id);
    }
  }
}
