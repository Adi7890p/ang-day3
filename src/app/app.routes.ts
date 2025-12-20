import { Routes } from '@angular/router';
// import { HomeComponent } from './home/home.component';
// import { AboutComponent } from './about/about.component';
// import { ContactComponent } from './contact/contact.component';
// import { NotFoundComponent } from './not-found/not-found.component';
// import { AdminComponent } from './admin/admin.component';
// import { DevloperComponent } from './devloper/devloper.component';

export const routes: Routes = [
    {
        path: "home",
        loadComponent: () => import('./home/home.component')
            .then((c) => c.HomeComponent)
    },
    {
        path: "about",
        loadComponent: () => import('./about/about.component')
            .then((com) => com.AboutComponent)
    },
    {
        path: "contact",
        loadComponent: () => import('./contact/contact.component').then((c) => c.ContactComponent), title: "Contact Page",
        children: [
            { path: "admin", loadComponent: () => import('./admin/admin.component').then((c) => c.AdminComponent) },
            { path: "developer", loadComponent: () => import('./devloper/devloper.component').then((c) => c.DevloperComponent) }
        ]
    },
    { path: "", redirectTo: "home", pathMatch: "full" },
    { path: "**", loadComponent: () => import('./not-found/not-found.component').then((c) => c.NotFoundComponent) },
];
