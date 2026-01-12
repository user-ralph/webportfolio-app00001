import React from 'react'
import './ContactButtonDark.css'
import { ChevronRight } from 'lucide-react'

const SeeProjectsButton = () => {
  return (
    <a href="#projects" className="contact-button-dark">
      <span className="contact-button-dark__content">
        <span className="contact-button-dark__chevron-left">
          <ChevronRight className="contact-button-dark__icon" />
        </span>
        <span className="contact-button-dark__text">See My Projects</span>
        <span className="contact-button-dark__chevron-right">
          <ChevronRight className="contact-button-dark__icon" />
        </span>
      </span>
    </a>
  )
}

export default SeeProjectsButton
