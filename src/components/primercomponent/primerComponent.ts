import { Component } from "@angular/core";

@Component({
  selector: "primer-component",
  standalone: false,
  templateUrl: "./primerComponent.html",
  styleUrl: "./primerComponent.css"
  // styleUrls: ["./primerComponent.css"]
})

export class PrimerComponent {
  public titulo: string;
  public descripcion: string;
  public year: number;

  constructor() {
    this.titulo = "Hoy es martes";
    this.descripcion = "Hoy gana el Madrid!!";
    this.year = 2025;
  }
}
