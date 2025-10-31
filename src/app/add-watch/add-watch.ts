import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { watch } from '../model/watch.model';
import { marque } from '../model/marque.model';
import { watchService } from '../services/watch.service';

@Component({
  selector: 'app-add-watch',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './add-watch.html'
})
export class Addwatch implements OnInit {
  newWatch = new watch();
  marques!: marque[];
  newIdmarque!: number;
  newMarque!: marque;
  myForm!: FormGroup;

  constructor(
    private watchService: watchService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Charger la liste des marques
    this.marques = this.watchService.listemarques();

    // Créer le formulaire réactif avec validations
    this.myForm = this.formBuilder.group({
      idwatch: ['', Validators.required,],
      nomwatch: ['', [Validators.required, Validators.minLength(3)]],
      prixwatch: [0, [Validators.required, Validators.min(1)]],
      dateCreation: ['', Validators.required],
      idmarque: ['', Validators.required],
    });
  }

  addwatch() {
    const formValues = this.myForm.value;

    // Créer l'objet Watch à ajouter
    const watchToAdd: watch = {
      idwatch: formValues.idwatch,
      nomwatch: formValues.nomwatch,
      prixwatch: formValues.prixwatch,
      dateCreation: formValues.dateCreation,
      marque: this.watchService.consultermarque(formValues.idmarque),
    };

    // Ajouter la montre via le service
    this.watchService.ajouterwatch(watchToAdd);

    // Rediriger vers la liste des montres
    this.router.navigate(['watches']);
  }
}
