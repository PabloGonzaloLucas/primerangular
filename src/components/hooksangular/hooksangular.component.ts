import { Component, OnInit, DoCheck } from "@angular/core";

@Component({
  selector:"hooks-angular",
  templateUrl:'./hooksangular.component.html',
  standalone: false
})

export default class HooksAngular implements OnInit{
  public mensaje: string;
  constructor() {
    this.mensaje = "Hoy es miercoles";
    console.log("constructor: Primero metodo de inicio de component")
  }

  cambiarMensaje(): void{
    this.mensaje="y mañana juernes!!!";
  }

  ngOnInit(): void {
    console.log("Soy On Init, despues de constructor!!")
  }

  ngDoCheck(): void{
    console.log("NgCheck cambiando algo en render")
  }
}

