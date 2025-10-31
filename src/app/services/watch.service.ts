import { Injectable } from '@angular/core';
import { watch } from '../model/watch.model';
import { marque } from '../model/marque.model';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class watchService {
  watchs: watch[]; //un tableau de watch
  marque!: marque[];
  watchsRecherche!: watch[];

  constructor() {
    this.marque = [{ idmarque: 1, nommarque: "Rolex" },
    { idmarque: 2, nommarque: "Tissot" },
    { idmarque: 3, nommarque: "Casio" },
    { idmarque: 4, nommarque: "Seiko" },
    { idmarque: 5, nommarque: "Omega" },
    { idmarque: 6, nommarque: "TAG Heuer" },
    { idmarque: 7, nommarque: "Citizen" }
    ];
    this.watchs = [
      { idwatch: 1, nomwatch: "Submariner", prixwatch: 8999.99, dateCreation: new Date("2023-01-15"), marque: { idmarque: 1, nommarque: "Rolex" } },
      { idwatch: 2, nomwatch: "PRX Powermatic 80", prixwatch: 795.00, dateCreation: new Date("2023-03-20"), marque: { idmarque: 2, nommarque: "Tissot" } },
      { idwatch: 3, nomwatch: "G-Shock DW5600", prixwatch: 99.99, dateCreation: new Date("2023-02-10"), marque: { idmarque: 3, nommarque: "Casio" } },
      { idwatch: 4, nomwatch: "Prospex Diver", prixwatch: 495.00, dateCreation: new Date("2023-04-05"), marque: { idmarque: 4, nommarque: "Seiko" } },
      { idwatch: 5, nomwatch: "Seamaster 300M", prixwatch: 5199.99, dateCreation: new Date("2023-01-30"), marque: { idmarque: 5, nommarque: "Omega" } },
      { idwatch: 6, nomwatch: "Carrera Chronograph", prixwatch: 5750.00, dateCreation: new Date("2023-05-15"), marque: { idmarque: 6, nommarque: "TAG Heuer" } },
      { idwatch: 7, nomwatch: "Promaster Diver", prixwatch: 349.99, dateCreation: new Date("2023-03-01"), marque: { idmarque: 7, nommarque: "Citizen" } },
      { idwatch: 8, nomwatch: "Datejust 41", prixwatch: 9350.00, dateCreation: new Date("2023-02-01"), marque: { idmarque: 1, nommarque: "Rolex" } },
      { idwatch: 9, nomwatch: "Seastar 2000", prixwatch: 895.00, dateCreation: new Date("2023-04-20"), marque: { idmarque: 2, nommarque: "Tissot" } },
      { idwatch: 10, nomwatch: "Edifice", prixwatch: 199.99, dateCreation: new Date("2023-05-01"), marque: { idmarque: 3, nommarque: "Casio" } }
    ];
  }

  listewatchs(): watch[] {
    return this.watchs;
  }

  listewatchs1(): Observable<watch[]> {
    return of(this.watchs);
  }

  ajouterwatch(watch: watch) {
    this.watchs.push(watch);
  }

  supprimerwatch(watch: watch) {
    const index = this.watchs.indexOf(watch, 0);
    if (index > -1) {
      this.watchs.splice(index, 1);
    }
  }
  watch!: watch;
  consulterwatch(id: number): watch {
    this.watch = this.watchs.find(g => g.idwatch == id)!;
    return this.watch;
  }
  updatewatch(watch: watch) {
    // Find the watch by id and replace the item in the array
    const index = this.watchs.findIndex(w => w.idwatch === watch.idwatch);
    if (index > -1) {
      this.watchs[index] = watch;
    }
  }
  listemarques(): marque[] {
    return this.marque;
  }
  consultermarque(id: number): marque {
    return this.marque.find(marque => marque.idmarque == id)!;
  }
  rechercherParmarque(idmarque: number): watch[] {
    this.watchsRecherche = [];
    this.watchs.forEach((cur, index) => {
      if (idmarque == cur.marque?.idmarque) {
        console.log("cur " + cur);
        this.watchsRecherche.push(cur);
      }
    });
    return this.watchsRecherche;
  }
} 
