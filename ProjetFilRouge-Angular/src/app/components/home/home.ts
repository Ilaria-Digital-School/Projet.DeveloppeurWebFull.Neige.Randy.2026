import { Component } from '@angular/core';
import { BannerHome } from '../banner-home/banner-home';
import { RecipesHome } from '../recipes-home/recipes-home';
import { VideoHome } from '../video-home/video-home';
import { NewsletterHome } from '../newsletter-home/newsletter-home';

@Component({
  imports: [BannerHome, RecipesHome, VideoHome, NewsletterHome],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
