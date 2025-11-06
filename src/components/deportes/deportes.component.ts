import { Component } from "@angular/core";

@Component({
  templateUrl:'./deportes.component.html',
  standalone: false,
  selector: "app-deportes",
  styleUrls: ["./deportes.component.css"]
})

export class DeportesComponent {
  public sports: Array<string>;
  public numeros: Array<number>;
  constructor(){
    this.numeros = [4,5,6,7,78,99,2,7]
    this.sports = ["Canicas", "Curling", "Dardos", "Petanca", "Pelota vasca", "Futbol"]
  }
}
