import { FileText } from 'lucide-react'
import profile from '../data/profile'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Olá, eu sou Pablo Costa,
          <br />
          desenvolvedor full stack.
        </h1>

        <p className="hero-description">
          Trabalho com Ruby on Rails e Python no backend, e React e TypeScript
          no frontend. Estou aberto a oportunidades com outras linguagens e
          stacks.
        </p>

        <div className="hero-actions">
          <a className="hero-button-primary" href="#projects">
            Conheça meus projetos
          </a>

          <a className="hero-button-secondary" href="#contact">
            Entre em contato
          </a>

          <a
            className="hero-button-secondary"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={16} aria-hidden="true" />
            Currículo (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
