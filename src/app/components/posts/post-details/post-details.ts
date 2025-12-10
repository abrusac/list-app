import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { PostsService } from '../../../services/posts.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatCard } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-post-details',
  imports: [CommonModule, MatProgressSpinner, MatCard, MatButton],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails {
  private route = inject(ActivatedRoute);
  postsService = inject(PostsService);
  loading = true;
  error: string | null = null;

  post$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) =>
      this.postsService.getOneCached(id).pipe(
        map((details) => ({ loading: false, error: null as string | null, details })),
        startWith({ loading: true, error: null, details: null }),
        catchError((err) =>
          of({ loading: false, error: 'Failed to load post, please refresh.', details: null })
        )
      )
    )
  );
  constructor(private router: Router) {}
  goBack() {
    this.router.navigate(['/posts']);
  }
}
