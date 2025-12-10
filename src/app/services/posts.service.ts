import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { Post } from '../models/post.model';
@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  private cache = new Map<number, Post>();

  private postsSubject = new BehaviorSubject<Post[]>([]);
  posts$ = this.postsSubject.asObservable();

  getAll(limit = 10): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts?_limit=${limit}`).pipe(
      tap((posts) => {
        posts.forEach((p) => this.cache.set(p.id, p));
        this.postsSubject.next(posts);
      })
    );
  }

  getById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/posts/${id}`);
  }

  getAllCached(limit = 10): Observable<Post[]> {
    const current = this.postsSubject.getValue();
    if (current.length > 0) {
      return of(current);
    }
    return this.getAll(limit);
  }

  getOneCached(id: number) {
    const current = this.postsSubject.getValue();
    const cached = current.find((post) => post.id === id);
    if (cached) {
      return of(cached);
    }
    return this.getById(id);
  }
}
