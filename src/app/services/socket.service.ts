import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket: Socket;
  constructor(private authService: AuthService) {
    // Same host as the SPA when apiBaseUrl is empty (Netlify proxy); else direct (e.g. local http → http API).
    this.socket = this.connect();
  }

  private connect(): Socket {
    const auth = { token: this.authService.getToken() };
    return environment.apiBaseUrl
      ? io(environment.apiBaseUrl, { auth })
      : io({ path: '/socket.io/', auth });
  }

  // The handshake token is fixed at connect time, so a new token needs a new connection.
  reconnect() {
    const previous = this.socket;
    const listeners = previous.listeners('editingStatusChanged');
    previous.disconnect();
    this.socket = this.connect();
    listeners.forEach(l => this.socket.on('editingStatusChanged', l));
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