import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JapaneseHowToStart } from './japanese-how-to-start';
import { JAPANESE_START_STEPS } from '../../core/data/japanese-start-steps';

describe('JapaneseHowToStart', () => {
  let fixture: ComponentFixture<JapaneseHowToStart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JapaneseHowToStart],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(JapaneseHowToStart);
    await fixture.whenStable();
  });

  it('renders one numbered step per data entry, in order', () => {
    const el: HTMLElement = fixture.nativeElement;
    const steps = el.querySelectorAll('.step');
    expect(steps.length).toBe(JAPANESE_START_STEPS.length);
    expect(steps[0].querySelector('.step-number')?.textContent?.trim()).toBe('1');
  });

  it('links the kana step to the Kana tool on this site', () => {
    const el: HTMLElement = fixture.nativeElement;
    const internal = Array.from(el.querySelectorAll<HTMLAnchorElement>('a.internal'));
    expect(internal.some((a) => a.getAttribute('href') === '/other-modules/kana')).toBe(true);
  });

  it('every link has exactly one of url or route', () => {
    for (const step of JAPANESE_START_STEPS) {
      for (const link of step.links ?? []) {
        expect(Boolean(link.url) !== Boolean(link.route)).toBe(true);
      }
    }
  });
});
