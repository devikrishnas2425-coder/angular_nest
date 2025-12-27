import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Data } from './pages/data/data';
import { Consult } from './pages/consult/consult';
import { Cyber } from './pages/cyber/cyber';
import { Home } from './pages/home/home';
import { Cloud } from './pages/cloud/cloud';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Service},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'consult',component:Consult},
    {path:'cloud',component:Cloud},
    {path:'home',component:Home}
    
];

