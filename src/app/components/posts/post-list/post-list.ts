import { Component, inject } from '@angular/core';
import { PostsService } from '../../../services/posts.service';
import { CommonModule } from '@angular/common';
import { MatDivider, MatList, MatListItem, MatNavList } from '@angular/material/list';
import { MatCard } from '@angular/material/card';
import { Router } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-post-list',
  imports: [
    CommonModule,
    MatList,
    MatListItem,
    MatCard,
    MatDivider,
    MatNavList,
    MatProgressSpinner,
  ],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  postsService = inject(PostsService);

  data$ = this.postsService.getAllCached(10).pipe(
    map((posts) => ({ loading: false, error: null as string | null, posts })),
    startWith({ loading: true, error: null, posts: [] }),
    catchError((err) =>
      of({ loading: false, error: 'Failed to load post, please refresh.', posts: [] })
    )
  );

  private router = inject(Router);
  openDetails(postId: number) {
    this.router.navigate(['/posts', postId]);
  }
}
