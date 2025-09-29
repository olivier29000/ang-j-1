import { Component } from '@angular/core';

@Component({
  selector: 'app-contenu',
  templateUrl: './contenu.component.html',
  styleUrls: ['./contenu.component.scss']
})
export class ContenuComponent {

  employeList = [
    { "nom": "François Petit", "poste": "Comptable", "departement": "Finance" },
  { "nom": "Gaëlle Simon", "poste": "Responsable RH", "departement": "Ressources Humaines" },
    { "nom": "Alice Dupont", "poste": "Développeuse Front-end", "departement": "Informatique" }
  ]

  showAlert() : void {
    console.log("showAlert")
  }
}
