import { Component } from '@angular/core';

@Component({
  selector:'app-root',
  templateUrl:'./app.component.html',
  styleUrls: ['./app.component.css']
})

export class Appcomponent{
  message='';

  showMessage() {
    this.message='Welcome to Angular!';
}
}