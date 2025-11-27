import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitcarComponent } from './submitcar.component';

describe('SubmitcarComponent', () => {
  let component: SubmitcarComponent;
  let fixture: ComponentFixture<SubmitcarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitcarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmitcarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
