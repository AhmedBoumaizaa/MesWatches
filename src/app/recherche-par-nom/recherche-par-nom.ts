import { Component, OnInit } from '@angular/core';
import { watch } from '../model/watch.model';
import { watchService } from '../services/watch.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchFilterPipe } from '../search-filter-pipe';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-recherche-par-nom',
  imports: [DatePipe, FormsModule,SearchFilterPipe,CommonModule],
  templateUrl: './recherche-par-nom.html',
  styles: ``
})
export class RechercheParNom implements OnInit {
  nomwatch!: string;
  watchs!: watch[];
  allwatchs!: watch[];
  searchTerm!: string;
  Idmarque!: number;
  constructor(private watchService: watchService) { }
  ngOnInit(): void {
    this.watchService.listewatchs1().subscribe(watchs => {
      console.log(watchs);
      this.watchs = watchs;
    })
  };
  onKeyUp(filterText: string) {
    this.watchs = this.allwatchs.filter(item =>
      item.nomwatch?.toLowerCase().includes(filterText));
  }
}
