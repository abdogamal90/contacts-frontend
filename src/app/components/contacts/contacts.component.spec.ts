import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ContactsComponent } from './contacts.component';
import { ContactsService } from '../../services/contacts.service';
import { SocketService } from '../../services/socket.service';
import { NotificationService } from '../../services/notification.service';

// Intent (SCR-4 finding 2): typing part of a name must filter by name only; also
// sending `search` made the API AND a whole-word text search and return nothing.
describe('ContactsComponent search', () => {
  const page = { contacts: [], pagination: { total: 0, page: 1, limit: 5, pages: 1 }, filters: {} };
  let getContacts: jasmine.Spy;
  let component: ContactsComponent;

  beforeEach(() => {
    getContacts = jasmine.createSpy('getContacts').and.returnValue(of(page));
    TestBed.configureTestingModule({
      imports: [ContactsComponent],
      providers: [
        provideRouter([]),
        { provide: ContactsService, useValue: { getContacts, getTags: () => of({ tags: [] }) } },
        { provide: SocketService, useValue: { onEditingStatusChanged: () => {} } },
        { provide: NotificationService, useValue: {} },
      ],
    });
    component = TestBed.createComponent(ContactsComponent).componentInstance;
  });

  it('sends a partial name as the name filter only, without a search param', () => {
    component.filters.name = 'Joh';
    component.loadContacts();
    const sent = getContacts.calls.mostRecent().args[0];
    expect(sent.name).toBe('Joh');
    expect('search' in sent).toBeFalse();
  });
});
