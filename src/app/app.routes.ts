import { Routes } from '@angular/router';
import { Mia } from './mia/mia';
import { Home } from './home/home';
import { Keypr } from './keypr/keypr';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'mia', component: Mia },
    { path: 'keypr', component: Keypr },
];