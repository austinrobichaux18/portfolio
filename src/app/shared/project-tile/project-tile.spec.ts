import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectTile } from './project-tile';
import { Project } from '../../core/models/Project';

const mockProject: Project = {
  id: 'mock-project',
  title: 'Mock Project',
  description: 'A project used for testing.',
  tags: ['C#', '.NET', 'Angular'],
  image: '/images/projects/tiles/mock.webp',
  status: 'In development',
  link: '/projects/mock-project',
};

describe('ProjectTile', () => {
  let fixture: ComponentFixture<ProjectTile>;

  async function render(project: Project) {
    fixture = TestBed.createComponent(ProjectTile);
    fixture.componentInstance.project = project;
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectTile],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('links the whole tile to the internal case study', async () => {
    const el = await render(mockProject);
    const link = el.querySelector('a.tile')!;
    expect(link.getAttribute('href')).toBe('/projects/mock-project');
    expect(link.getAttribute('target')).toBeNull();
  });

  it('opens an external link in a new tab', async () => {
    const el = await render({ ...mockProject, link: 'https://example.com' });
    expect(el.querySelector('a.tile')!.getAttribute('target')).toBe('_blank');
  });

  it('renders image, status, title and the first two tags', async () => {
    const el = await render(mockProject);
    expect(el.querySelector('img')!.getAttribute('src')).toBe(mockProject.image);
    expect(el.querySelector('.status')!.textContent!.trim()).toBe('In development');
    expect(el.querySelector('h3')!.textContent!.trim()).toBe('Mock Project');
    expect(el.querySelector('.meta')!.textContent!.trim()).toBe('C# · .NET');
  });

  it('renders a plain tile when there is no link', async () => {
    const el = await render({ ...mockProject, link: undefined });
    expect(el.querySelector('a')).toBeNull();
    expect(el.querySelector('div.tile')).not.toBeNull();
  });
});
