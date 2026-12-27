import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoAdmin } from './pedido-admin';

describe('PedidoAdmin', () => {
  let component: PedidoAdmin;
  let fixture: ComponentFixture<PedidoAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(PedidoAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
