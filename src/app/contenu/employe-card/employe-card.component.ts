import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-employe-card',
  templateUrl: './employe-card.component.html',
  styleUrls: ['./employe-card.component.scss']
})
export class EmployeCardComponent {

  @Input() nom : string = ""
  @Input() poste : string = ""
  @Input() departement : string = ""

  @Output() hasBeenCanceled = new EventEmitter<void>() 

  hasBeenCanceledMethod() : void {
    this.hasBeenCanceled.emit()
  }

}
