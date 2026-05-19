import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { IonicModule, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-input',
  templateUrl: './input.page.html',
  styleUrls: ['./input.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]

})

export class InputPage {

  producto = {

    nombre: '',
    precio: null,
    stock: null,
    codigo: ''

  };

  constructor(
    private alertController: AlertController
  ) { }

  async onSubmit(formulario: NgForm) {
    console.log('Formulario válido');
    console.log(this.producto);
    console.log(formulario);

    const alert = await this.alertController.create({
      header: 'Registro Exitoso',
      message: `Se ha ingresado con éxito el producto ${this.producto.nombre}`,
      buttons: ['OK']
    });

    await alert.present();
    formulario.resetForm();

  }

}