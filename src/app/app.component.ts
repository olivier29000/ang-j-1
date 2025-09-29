import { Component } from '@angular/core';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'logicielRh';

  openSweetAlert() : void {
    Swal.fire({
      title: 'Succès !',
      text: 'Votre opération a réussi.',
      icon: 'success',
      confirmButtonText: 'OK'
    });
  }
}
