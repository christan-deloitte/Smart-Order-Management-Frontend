// src/app/core/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/**
 * Simple wrapper that prefixes every request with the Spring‑Boot API base path
 * and centralises error handling.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  /** Change this if your backend is served from a different context path */
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  /** GET request */
  get<T>(url: string, params?: HttpParams, headers?: HttpHeaders): Observable<T> {
    return this.http
      .get<T>(this.buildUrl(url), { params, headers })
      .pipe(catchError(this.handleError));
  }

  /** POST request */
  post<T>(url: string, body: any, headers?: HttpHeaders): Observable<T> {
    return this.http
      .post<T>(this.buildUrl(url), body, { headers })
      .pipe(catchError(this.handleError));
  }

  /** PUT request */
  put<T>(url: string, body: any, headers?: HttpHeaders): Observable<T> {
    return this.http
      .put<T>(this.buildUrl(url), body, { headers })
      .pipe(catchError(this.handleError));
  }

  /** DELETE request */
  delete<T>(url: string, headers?: HttpHeaders): Observable<T> {
    return this.http.delete<T>(this.buildUrl(url), { headers }).pipe(catchError(this.handleError));
  }

  /** Helper – prepend the base URL */
  private buildUrl(path: string): string {
    // Ensure no double slashes when path already starts with '/'
    return `${this.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  }

  /** Central error handling – replace with a toast/notification service later */
  private handleError(err: HttpErrorResponse) {
    console.error('API error', err);
    // Forward a user‑friendly error object
    return throwError(() => ({
      status: err.status,
      message: err.error?.message ?? err.statusText,
    }));
  }
}
