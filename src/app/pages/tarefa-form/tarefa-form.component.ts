import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TarefaService } from '../../services/tarefa.service';
import { CATEGORIAS, PRIORIDADES } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './tarefa-form.component.html',
  styleUrls: ['./tarefa-form.component.css']
})
export class TarefaFormComponent implements OnInit {
  tarefaForm!: FormGroup;
  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;
  
  modoEdicao = false;
  tarefaId?: number;

  constructor(
    private fb: FormBuilder,
    private tarefaService: TarefaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.verificarModoEdicao();
  }

  initForm(): void {
    this.tarefaForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      descricao: [''],
      categoria: ['', Validators.required],
      prioridade: ['', Validators.required],
      concluida: [false]
    });
  }

  verificarModoEdicao(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicao = true;
      this.tarefaId = Number(id);
      const tarefa = this.tarefaService.getTarefaById(this.tarefaId);
      
      if (tarefa) {
        this.tarefaForm.patchValue({
          titulo: tarefa.titulo,
          descricao: tarefa.descricao,
          categoria: tarefa.categoria,
          prioridade: tarefa.prioridade,
          concluida: tarefa.concluida
        });
      } else {
        this.router.navigate(['/tarefas']);
      }
    }
  }

  salvar(): void {
    if (this.tarefaForm.valid) {
      if (this.modoEdicao && this.tarefaId) {
        this.tarefaService.atualizarTarefa(this.tarefaId, this.tarefaForm.value);
      } else {
        this.tarefaService.adicionarTarefa(this.tarefaForm.value);
      }
      this.router.navigate(['/tarefas']);
    } else {
      Object.keys(this.tarefaForm.controls).forEach(key => {
        this.tarefaForm.get(key)?.markAsTouched();
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/tarefas']);
  }
}
