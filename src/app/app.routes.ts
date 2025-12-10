import { Routes } from '@angular/router';
import { PostList } from './components/posts/post-list/post-list';
import { PostDetails } from './components/posts/post-details/post-details';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: PostList },
  { path: 'posts/:id', component: PostDetails },
  { path: '**', redirectTo: 'posts' },
];
