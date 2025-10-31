import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { watchService } from '../services/watch.service';
import { watch } from '../model/watch.model';
import { marque } from '../model/marque.model';

@Component({
  selector: 'app-update-watch',
  templateUrl: './update-watch.html',
  styles: [``],
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
})
export class Updatewatch implements OnInit {
  currentwatch = new watch();
  marques!: marque[];
  myForm!: FormGroup;
  updatedmarqueId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private watchService: watchService,
    private formBuilder: FormBuilder
  ) {}

  private formatDate(date: Date): string {
    const d = new Date(date);
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  }

  ngOnInit(): void {
    // Charger les marques
    this.marques = this.watchService.listemarques();

    // Charger la montre actuelle à partir de l'ID dans l'URL
    this.currentwatch = this.watchService.consulterwatch(this.activatedRoute.snapshot.params['id']);
    this.updatedmarqueId = this.currentwatch.marque!.idmarque;

    // Formater la date pour l’affichage
    const formattedDate = this.formatDate(this.currentwatch.dateCreation!);

    // Créer le formulaire réactif
    this.myForm = this.formBuilder.group({
      idwatch: [this.currentwatch.idwatch, [Validators.required, Validators.pattern('^[0-9]*$')]],
      nomwatch: [this.currentwatch.nomwatch, [Validators.required,Validators.minLength(3)]],
      prixwatch: [this.currentwatch.prixwatch, [Validators.required, Validators.min(0)]],
      dateCreation: [formattedDate, Validators.required],
      idmarque: [this.currentwatch.marque!.idmarque, Validators.required],
    });
  }

  updatewatch() {

  const formValues = this.myForm.getRawValue();

  const updatedwatch: watch = {
    idwatch: Number(formValues.idwatch),
    nomwatch: formValues.nomwatch,
    prixwatch: formValues.prixwatch,
    // ensure we store a Date instance
    dateCreation: formValues.dateCreation ? new Date(formValues.dateCreation) : undefined,
    marque: this.watchService.consultermarque(Number(formValues.idmarque)),
  };

  this.watchService.updatewatch(updatedwatch);
  console.log('✅ Watch updated successfully:', updatedwatch);
  this.router.navigate(['watches']);
}

}
