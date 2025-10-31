import { Routes } from '@angular/router';
import { watches } from './watches/watches';
import { Addwatch } from './add-watch/add-watch';
import { Updatewatch } from './update-watch/update-watch';
import { RechercheParmarque } from './recherche-par-type/recherche-par-marque';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';

export const routes: Routes = [
    {path: "watches", component : watches},
    {path: "add-watch", component : Addwatch},
    {path: "", redirectTo: "watches", pathMatch: "full"},
    {path: "updatewatch/:id",  component: Updatewatch},
    {path: "rechercheParmarque", component : RechercheParmarque},
    {path: "rechercheParNom", component : RechercheParNom},
];
