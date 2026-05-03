import { Routes } from '@angular/router';
import {GeneraliteSpringBoot} from './generalite-spring-boot/generalite-spring-boot';
import {Annotation} from './annotation/annotation';
import {PersistanceBdd} from './persistance-bdd/persistance-bdd';
import {JPAEntities} from './jpa-entities/jpa-entities';
import {POO} from './poo/poo';
import {Collections} from './collections/collections';
import {ExceptionErreur} from './exception-erreur/exception-erreur';

export const routes: Routes = [

  { path : 'generalite' , component: GeneraliteSpringBoot },
  { path : 'annotation' , component : Annotation },
  { path: 'persistance-bbd' , component: PersistanceBdd},
  { path: 'jpa-entities', component: JPAEntities},
  { path: 'poo', component: POO },
  { path: 'collection', component: Collections},
  { path : 'exceptions', component: ExceptionErreur }

];
