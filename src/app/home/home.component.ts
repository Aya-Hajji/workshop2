import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  title:string =  'Welcome 4se1';
color='red';
namefilter:string='';

products: any =[
  {name: "iphone15", price: 1200, quantity: 10 , nbrlike :0},
  {name: "iphone16", price: 2500, quantity: 5 , nbrlike :0},
  {name: "iphone17", price: 4500,  quantity: 10 , nbrlike :0}
    
]
save(){
  alert("hello")
}
like(product: any) {
  if (!product) return;
  product.nbrlike = (product.nbrlike || 0) + 1;
}
buy: number = 0; // ou n'importe quelle valeur
onBuy(product: any) {
  if (!product) return;
  if (!product.quantity || product.quantity <= 0) return;
  product.quantity--;
  this.buy = product.quantity;
}

  
}
