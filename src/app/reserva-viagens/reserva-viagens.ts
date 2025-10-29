import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reserva-viagens',
  standalone: false,
  templateUrl: './reserva-viagens.html',
  styleUrls: ['./reserva-viagens.css']
})
export class ReservaViagens implements OnInit {
  viagemForm!: FormGroup;
  destinos = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.viagemForm = this.fb.group({
      destino: ['', Validators.required],
      dataIda: ['', Validators.required],
      dataVolta: ['', Validators.required],
      passageiros: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    const dadosSalvos = localStorage.getItem('reservaViagem');
    if (dadosSalvos) {
      this.viagemForm.patchValue(JSON.parse(dadosSalvos));
    }

    this.viagemForm.valueChanges.subscribe((valores) => {
      localStorage.setItem('reservaViagem', JSON.stringify(valores));
    });
  }

  campoInvalido(campo: string): boolean {
    const controle = this.viagemForm.get(campo);
    return !!(controle && controle.invalid && (controle.dirty || controle.touched));
  }

  get dataVoltaInvalida(): boolean {
    const ida = this.viagemForm.get('dataIda')?.value;
    const volta = this.viagemForm.get('dataVolta')?.value;
    return ida && volta && new Date(volta) <= new Date(ida);
  }

  get passageirosInvalidos(): boolean {
    const qtd = this.viagemForm.get('passageiros')?.value;
    return qtd && (qtd < 1 || qtd > 5);
  }

  enviarFormulario(): void {
    if (this.viagemForm.valid && !this.dataVoltaInvalida && !this.passageirosInvalidos) {
      console.log(this.viagemForm.value);
      localStorage.removeItem('reservaViagem');
      alert('Formulário enviado com sucesso!');
      this.viagemForm.reset();
    } else {
      this.viagemForm.markAllAsTouched();
    }
  }
}
