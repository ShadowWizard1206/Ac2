import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaViagens } from './reserva-viagens';

describe('ReservaViagens', () => {
  let component: ReservaViagens;
  let fixture: ComponentFixture<ReservaViagens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReservaViagens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservaViagens);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
