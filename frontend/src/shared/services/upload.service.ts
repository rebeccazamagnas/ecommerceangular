import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_BASE } from '../../shared/api';

interface UploadResponse { filename: string; url: string; }

@Injectable({ providedIn: 'root' })
export class UploadService {
  constructor(private http: HttpClient) {}

  private authOpts() {
    let raw =
      localStorage.getItem('token') ??
      sessionStorage.getItem('token') ??
      '';
    const token = raw.trim().replace(/^"(.*)"$/, '$1'); // remove aspas, se houver
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  upload(file: File) {
    const form = new FormData();
    form.append('file', file, file.name);
    // não defina Content-Type manualmente; o HttpClient trata o boundary do multipart
    return this.http.post<UploadResponse>(`${API_BASE}/upload`, form, this.authOpts());
  }
}
