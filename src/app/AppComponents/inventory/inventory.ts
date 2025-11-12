import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-inventory',
  standalone: false,
  templateUrl: './inventory.html',
  styleUrls: ['./inventory.css']
})
export class Inventory {

  inventory: any[] = [];
 
  inventoryForm = {
    productId: '',
    productName: '',
    availability: 0,
    recordPoint: 0
  };

  ngOnInit(): void {
    this.inventory=[
      { productId: 'P001', productname: 'Laptop', availability: 10, recordPoint: 5 },
  ];
  }




  onSubmit(): void {
    alert("Form submitted successfully" + JSON.stringify(this.inventory));

  }

}
