import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('app routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it.each([
    ['/other-modules', '/modules'],
    ['/other-modules/kana', '/modules/kana'],
    ['/other-modules/my-kitchen/new', '/modules/my-kitchen/new'],
    [
      '/other-modules/investment-calculator?startingAmount=25000&interestRate=8#top',
      '/modules/investment-calculator?startingAmount=25000&interestRate=8#top',
    ],
  ])('redirects old %s to %s', async (from, to) => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(from);
    expect(TestBed.inject(Router).url).toBe(to);
  });
});
