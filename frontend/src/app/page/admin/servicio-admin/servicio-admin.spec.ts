import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicioAdmin } from './servicio-admin';

describe('ServicioAdmin', () => {
  let component: ServicioAdmin;
  let fixture: ComponentFixture<ServicioAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicioAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicioAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
