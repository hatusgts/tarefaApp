import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalTarefas = 0;
  tarefasPendentes = 0;
  tarefasConcluidas = 0;
  prioridadeAlta = 0;
  prioridadeMedia = 0;
  prioridadeBaixa = 0;

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.tarefaService.getTarefas().subscribe(tarefas => {
      this.calcularEstatisticas(tarefas);
    });
  }

  private calcularEstatisticas(tarefas: Tarefa[]): void {
    this.totalTarefas = tarefas.length;
    this.tarefasConcluidas = tarefas.filter(t => t.concluida).length;
    this.tarefasPendentes = this.totalTarefas - this.tarefasConcluidas;

    this.prioridadeAlta = tarefas.filter(t => t.prioridade === 'Alta').length;
    this.prioridadeMedia = tarefas.filter(t => t.prioridade === 'Média').length;
    this.prioridadeBaixa = tarefas.filter(t => t.prioridade === 'Baixa').length;
  }
}
