import React from 'react'
import './ContactButtonLight.css'
import { ChevronRight } from 'lucide-react'

const DownloadResume = () => {
  return (
    <a href="/resume.pdf" download className="contact-button-light">
      <span className="contact-button-light__content">
        <span className="contact-button-light__chevron-left">
          <ChevronRight className="contact-button-light__icon" />
        </span>
        <span className="contact-button-light__text">Download Resume</span>
        <span className="contact-button-light__chevron-right">
          <ChevronRight className="contact-button-light__icon" />
        </span>
      </span>
    </a>
  )
}

export default DownloadResume
