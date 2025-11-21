import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ColchonComponent } from './pages/colchon/colchon.component';
import { CamaComponent } from './pages/cama/cama.component';

export const routes: Routes = [
    
    {path:'', 
        component: HomeComponent,
    },
    {path:'api/colchones', 
        component: ColchonComponent,
    },
    {path:'api/camas', 
        component: CamaComponent,
    },
];

