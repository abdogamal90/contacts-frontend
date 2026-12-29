import { TestBed } from '@angular/core/testing';
import { SocketService } from './socket.service';
import { AuthService } from './auth.service';

// Intent (SCR-4 finding 6): after a rename the socket must reconnect with the fresh
// token and keep the editing-status listener the contacts page registered.
describe('SocketService.reconnect', () => {
  let token = 'old-token';
  let service: SocketService;

  beforeEach(() => {
    token = 'old-token';
    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: { getToken: () => token } }],
    });
    service = TestBed.inject(SocketService);
  });

  afterEach(() => (service as any).socket.disconnect());

  it('opens a new connection that authenticates with the current token', () => {
    const before = (service as any).socket;
    expect(before.auth).toEqual({ token: 'old-token' });
    token = 'fresh-token';
    service.reconnect();
    const after = (service as any).socket;
    expect(after).not.toBe(before);
    expect(after.auth).toEqual({ token: 'fresh-token' });
    expect(before.active).toBeFalse();
  });

  it('carries the editing-status listener over', () => {
    const cb = () => {};
    service.onEditingStatusChanged(cb);
    service.reconnect();
    expect((service as any).socket.listeners('editingStatusChanged')).toEqual([cb]);
  });
});
