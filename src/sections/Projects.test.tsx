import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import projects from '../data/projects'
import Projects from './Projects'

function getProjectCard(title: string): HTMLElement {
  const card = screen.getByRole('heading', { name: title }).closest('article')
  if (!card) {
    throw new Error(`Expected the ${title} heading inside an <article>.`)
  }
  return card
}

const videoCaptions = projects.flatMap(({ title, video }) =>
  video ? [{ title, caption: video.caption }] : [],
)

describe('Projects', () => {
  it.each(projects)(
    'shows $title with links to GitHub and the demo',
    (project) => {
      render(<Projects />)

      const card = within(getProjectCard(project.title))
      expect(card.getByText(project.description)).toBeInTheDocument()
      expect(card.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
        'href',
        project.github,
      )
      expect(card.getByRole('link', { name: /Ver demo/ })).toHaveAttribute(
        'href',
        project.demo,
      )
    },
  )

  it('shows Jukebox Hub first, as the only main project', () => {
    render(<Projects />)

    const [firstCard, ...otherCards] = screen.getAllByRole('article')
    expect(
      within(firstCard).getByRole('heading', { name: 'Jukebox Hub' }),
    ).toBeInTheDocument()
    expect(within(firstCard).getByText(/Projeto principal/i)).toBeVisible()

    otherCards.forEach((card) => {
      expect(within(card).queryByText(/Projeto principal/i)).toBeNull()
    })
  })

  it('puts every project in the grid when none is featured', () => {
    const withoutMain = projects.map((project) => ({
      ...project,
      featured: false,
    }))
    render(<Projects projectList={withoutMain} />)

    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
    expect(screen.queryByText(/Projeto principal/i)).toBeNull()
  })

  it('lists highlights only on the main project card', () => {
    render(<Projects />)

    const [mainCard, ...gridCards] = screen.getAllByRole('article')
    expect(within(mainCard).getByRole('list')).toBeInTheDocument()

    gridCards.forEach((card) => {
      expect(within(card).queryByRole('list')).toBeNull()
    })
  })

  it.each(projects)('shows at most 4 technologies for $title', (project) => {
    render(<Projects />)

    const card = within(getProjectCard(project.title))
    project.technologies.forEach((technology) => {
      expect(card.getByText(technology)).toBeInTheDocument()
    })
    expect(project.technologies.length).toBeLessThanOrEqual(4)
  })

  it.each(videoCaptions)(
    'explains that the $title video is a demonstration',
    ({ title, caption }) => {
      render(<Projects />)

      const card = within(getProjectCard(title))
      expect(card.getByText(caption, { selector: 'figcaption' })).toBeVisible()
    },
  )
})
