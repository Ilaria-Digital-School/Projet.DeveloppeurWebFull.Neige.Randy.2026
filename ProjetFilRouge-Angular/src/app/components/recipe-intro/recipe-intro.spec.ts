import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeIntro } from './recipe-intro';

describe('RecipeIntro', () => {
  let component: RecipeIntro;
  let fixture: ComponentFixture<RecipeIntro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeIntro],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeIntro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
