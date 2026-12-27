import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EspacioAdmin } from './espacio-admin';

describe('EspacioAdmin', () => {
  let component: EspacioAdmin;
  let fixture: ComponentFixture<EspacioAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EspacioAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(EspacioAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
