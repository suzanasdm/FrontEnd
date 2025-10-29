import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Aluno } from '../model/aluno.model';
import { AlunoService } from '../services/Aluno.service';

@Component({
  selector: 'app-aluno',
  imports: [FormsModule,CommonModule],
  templateUrl: './aluno.component.html',
  styleUrl: './aluno.component.css'
})
export class AlunoComponent {
  novoAluno: Aluno = {
    ra: '',
    nome:'',
    DtNascimento: '',
    curso: ''
  };
  listaAlunos: Aluno []= [];
  
  constructor (private AlunoService: AlunoService){
    this.listaAlunos = this.AlunoService.getAlunos();
  }
  adicionarAluno(){
    this.AlunoService.adicionarAluno({...this.novoAluno});
    this.novoAluno = {ra: '',nome: '',DtNascimento:'',curso:''};
  }

}
