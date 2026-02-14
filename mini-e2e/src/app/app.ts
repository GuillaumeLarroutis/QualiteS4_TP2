import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public title = 'mini-e2e';
  public points = 1

  onPlus() {
    this.points++
  }

  onReset(){
    this.points =0
  }
}
