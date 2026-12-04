import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai'

const SocialLinks = ({ className = '', size = 'md', variant = 'fill' }) => {
  const socials = [
    { name: 'GitHub', url: 'https://github.com/yashdhonde88', Icon: AiFillGithub, label: 'GitHub' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/yash-dhonde', Icon: AiFillLinkedin, label: 'LinkedIn' },
  ]

  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="transition-colors duration-300 hover:text-accent-primary focus:outline-none"
        >
          <social.Icon className={sizeClasses[size]} />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
