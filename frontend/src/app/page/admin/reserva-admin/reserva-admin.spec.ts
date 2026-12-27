import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaAdmin } from './reserva-admin';

describe('ReservaAdmin', () => {
  let component: ReservaAdmin;
  let fixture: ComponentFixture<ReservaAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
