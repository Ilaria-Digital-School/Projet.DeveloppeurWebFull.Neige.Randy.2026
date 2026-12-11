import { Routes } from '@angular/router';
import { Contact } from './components/contact/contact';
import { Signin } from './components/signin/signin';
import { Search } from './components/search/search';
import { Recipe } from './components/recipe/recipe';
import { Home } from './components/home/home';

export const routes: Routes = [
    {path: "", component:Home},
    {path: "contact", component:Contact},
    {path: "sign-in", component:Signin},
    {path: "sign-up", component:Signin},
    {path: "search", component:Search},
    {path: "recipe", component:Recipe},
    
];
