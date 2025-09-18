import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { AboutComponent } from './page/about/about.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MenComponent } from './relative_group/men/men.component';
import { WomenComponent } from './relative_group/women/women.component';
import { KidsComponent } from './relative_group/kids/kids.component';
import { ProfileComponent } from './profile/profile.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { BagComponent } from './bag/bag.component';
import { HomeLivingComponent } from './relative_group/home-living/home-living.component';

import { NgModule } from '@angular/core';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './auth.guard';


export const routes: Routes = [
    {path: "", component:LoginComponent},
    {path: "home", component:HomeComponent},
    {path: "about", component:AboutComponent},
    {path: "navbar", component:NavbarComponent},
    {path: "men", component:MenComponent},
    {path: "women", component:WomenComponent},
    {path: "kids", component:KidsComponent},
    {path: "profile", component:ProfileComponent},
    {path: "wishlist", component:WishlistComponent},
    {path: "bag", component:BagComponent},
    {path: "home_living", component:HomeLivingComponent}
];
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule {}