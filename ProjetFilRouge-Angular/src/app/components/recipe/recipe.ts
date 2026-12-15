import { Component } from '@angular/core';
import { RecipeIntro } from '../recipe-intro/recipe-intro';
import { RecipeContent } from '../recipe-content/recipe-content';
import { RecipeRecommended } from '../recipe-recommended/recipe-recommended';

@Component({
  imports: [RecipeIntro, RecipeContent, RecipeRecommended],
  selector: 'app-recipe',
  styleUrl: './recipe.css',
  templateUrl: './recipe.html',
})
export class Recipe {}
