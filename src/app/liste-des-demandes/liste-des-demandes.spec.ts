import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesDemandes } from './liste-des-demandes';

describe('ListeDesDemandes', () => {
  let component: ListeDesDemandes;
  let fixture: ComponentFixture<ListeDesDemandes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesDemandes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesDemandes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
