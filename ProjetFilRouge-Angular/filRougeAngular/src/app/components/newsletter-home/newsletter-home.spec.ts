import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewsletterHome } from './newsletter-home';

describe('NewsletterHome', () => {
  let component: NewsletterHome;
  let fixture: ComponentFixture<NewsletterHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsletterHome],
    }).compileComponents();

    fixture = TestBed.createComponent(NewsletterHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
