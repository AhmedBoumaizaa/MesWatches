import { Component, OnInit } from '@angular/core';
import { watch } from '../model/watch.model';
import { watchService } from '../services/watch.service';
import { CommonModule, DatePipe } from '@angular/common';
import { marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recherche-par-marque',
  imports: [DatePipe,FormsModule,RouterLink],
  templateUrl: './recherche-par-marque.html',
  styles: ``
})
export class RechercheParmarque implements OnInit {
  watchs: watch[]=[];
  Idmarque!: number;
  marques!: marque[];
  allwatchs!: watch[];
  searchTerm!: string;
  constructor(private watchService: watchService) {

  }
  ngOnInit(): void {
    this.watchs = [];
    this.marques = this.watchService.listemarques();
  }
  onChange() {
    console.log(this.Idmarque);
    this.watchs = this.watchService.rechercherParmarque(this.Idmarque);
  }
  supprimerwatch(g: watch) {
    //console.log(g);
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.watchService.supprimerwatch(g);
    this.watchs = this.watchService.rechercherParmarque(this.Idmarque);
  }
  onKeyUp(filterText : string){
this.watchs = this.allwatchs.filter(item => item.nomwatch?.toLowerCase().includes(filterText));
  }}
