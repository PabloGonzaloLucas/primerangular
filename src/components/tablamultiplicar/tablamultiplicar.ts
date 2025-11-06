import { Component } from '@angular/core';

@Component({
  selector: 'app-tablamultiplicar',
  standalone: false,
  templateUrl: './tablamultiplicar.html',
  styleUrl: './tablamultiplicar.css',
})
export class Tablamultiplicar {
  public numeros : Array<number>
  public num: number;
  public pulsado: boolean
  constructor(){
    this.numeros = []
    this.num = 0
    this.pulsado = false
  }

  generarTabla(): void{
    this.numeros=[]
    for(let i=1; i<=10; i++){
      this.numeros.push(this.num*i)
    }
  }

  generarTablaString(): string{
    let html = "<tbody>";
    for (let i = 1; i <= 10; i++) {
      html += "<tr>"
      html += "<td>"+i +"*"+ this.num+"</td>"
      html += "<td>"+this.num*i+"</td>"
      html += "</tr>"
    }
    html += "</tbody>";
    return html;
  }
}
