import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { MenComponent } from '../../relative_group/men/men.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  offers = [
    {
      title: 'Flat 50% Off on Men’s Wear',
      description: 'Trendy shirts, jeans & more',
      image: 'assets/offers/men.jpg'
    },
    {
      title: 'Buy 1 Get 1 Free - Women Collection',
      description: 'Sarees, Kurtis & Dresses',
      image: 'assets/offers/women.jpg'
    },
    {
      title: 'Kids Fashion Starting ₹299',
      description: 'Cute, comfy, and colorful',
      image: 'assets/offers/kids.jpg'
    },
    {
      title: 'Home Decor Offers Upto 70% Off',
      description: 'Modern & stylish home items',
      image: 'assets/offers/home.jpg'
    }
  ];
}
