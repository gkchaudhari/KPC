import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Activities } from './activities/activities';
import { OurSchool } from './our-school/our-school';
import { More } from './more/more';
import { PastoralCare } from './pastoral-care/pastoral-care';
import { AboutUs } from './about-us/about-us';

import { SingUp } from './sing-up/sing-up';
import { SignIn } from './sign-in/sign-in';
import { AddEvent } from './add-event/add-event';
import { ListEvent } from './list-event/list-event';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'activities',
    component: Activities,
  },
  {
    path: 'our-school',
    component: OurSchool,
  },
  {
    path: 'more',
    component: More,
  },
  {
    path: 'pastoral-care',
    component: PastoralCare,
  },
  {
    path: 'about-us',
    component: AboutUs,
  },
  {
    path:'sign-up',
    component: SingUp
  },
  {
    path:'sign-in',
    component:SignIn
  },
    {
    path:'add-event',
    component:AddEvent
  },
  {
    path: 'list-event',
    component: ListEvent
  }
];
