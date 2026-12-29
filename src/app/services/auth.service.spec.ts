import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';

// Intent (SCR-4 finding 6): a rename returns a fresh JWT that must replace the stored one.
describe('AuthService.updateUsername', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  it('replaces the stored token with the one the API returns', () => {
    localStorage.setItem('token', 'old-token');
    service.updateUsername('alice2').subscribe();
    const req = http.expectOne(r => r.url.endsWith('/api/user/username'));
    expect(req.request.body).toEqual({ username: 'alice2' });
    req.flush({ token: 'fresh-token' });
    expect(service.getToken()).toBe('fresh-token');
  });

  it('keeps the stored token when the response has none', () => {
    localStorage.setItem('token', 'old-token');
    service.updateUsername('alice2').subscribe();
    http.expectOne(r => r.url.endsWith('/api/user/username')).flush({});
    expect(service.getToken()).toBe('old-token');
  });
});
