import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket: Socket;
  constructor(private authService: AuthService) {
    // Same host as the SPA when apiBaseUrl is empty (Netlify proxy); else direct (e.g. local http → http API).
    this.socket = environment.apiBaseUrl
      ? io(environment.apiBaseUrl, { auth: { token: this.authService.getToken() } })
      : io({ path: '/socket.io/', auth: { token: this.authService.getToken() } });
  }

  startEditing(contactId: string) {
    this.socket.emit('startEditing', { contactId });
  }

  stopEditing(contactId: string) {
    this.socket.emit('stopEditing', { contactId });
  }

  onEditingStatusChanged(callback: (data: any) => void) {
    this.socket.on('editingStatusChanged', callback);
  }
}