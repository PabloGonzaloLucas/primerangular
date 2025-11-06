import { Component } from "@angular/core";

@Component({
  templateUrl:'./deportesv2.component.html',
  standalone: false,
  selector: "app-deportesv2",
  styleUrls: ["./deportesv2.component.css"]
})

export class Deportesv2Component {
  public sports: Array<string>;
  public numeros: Array<number>;
  constructor(){
    this.numeros = [4,5,6,7,78,99,2,7]
    this.sports = ["Canicas", "Curling", "Dardos", "Petanca", "Pelota vasca", "Futbol"]
  }
}
