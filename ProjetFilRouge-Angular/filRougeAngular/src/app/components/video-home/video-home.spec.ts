import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VideoHome } from './video-home';

describe('VideoHome', () => {
  let component: VideoHome;
  let fixture: ComponentFixture<VideoHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoHome],
    }).compileComponents();

    fixture = TestBed.createComponent(VideoHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
