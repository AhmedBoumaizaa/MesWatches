import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { watch } from '../model/watch.model';
import { watchService } from '../services/watch.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-watches',
  imports: [CommonModule,RouterLink],
  templateUrl: './watches.html',
})
export class watches {
  watches: watch[]; //un tableau de watches
  constructor(private watchService: watchService) {
    this.watches = watchService.listewatchs();
  }
  supprimerwatch(g: watch) {
    //console.log(g);
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.watchService.supprimerwatch(g);
  }
}
