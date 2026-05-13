import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CardLabel } from "./card-label/card-label";
import { CardPricing } from './card-pricing/card-pricing';

@Component({
  selector: 'card',

  imports: [CardLabel, CardPricing, NgOptimizedImage],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card { }
