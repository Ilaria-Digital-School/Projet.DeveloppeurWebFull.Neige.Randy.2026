import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeRecommended } from './recipe-recommended';

describe('RecipeRecommended', () => {
  let component: RecipeRecommended;
  let fixture: ComponentFixture<RecipeRecommended>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeRecommended],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeRecommended);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
