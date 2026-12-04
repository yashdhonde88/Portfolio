import {
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
  SiReact,
  SiFramer,
  SiVite,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiJsonwebtokens,
  SiPostman,
  SiPython,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'

const ICON_MAP = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: FaCss3Alt, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  tailwind: { Icon: SiTailwindcss, color: '#38BDF8' },
  react: { Icon: SiReact, color: '#61DAFB' },
  framer: { Icon: SiFramer, color: '#BB4B96' },
  vite: { Icon: SiVite, color: '#646CFF' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  node: { Icon: SiNodedotjs, color: '#68A063' },
  express: { Icon: SiExpress, color: '#FFFFFF' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  api: { Icon: TbApi, color: '#22D3EE' },
  jwt: { Icon: SiJsonwebtokens, color: '#D63AFF' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
  python: { Icon: SiPython, color: '#3776AB' },
  cpp: { Icon: SiCplusplus, color: '#00599C' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#FFFFFF' },
  vscode: { Icon: VscVscode, color: '#007ACC' },
}

const TechIcon = ({ icon, className = 'w-8 h-8' }) => {
  const entry = ICON_MAP[icon]
  if (!entry) {
    return <span className="text-sm font-bold text-purple-300 uppercase">{icon?.slice(0, 2) || 'JS'}</span>
  }
  const { Icon, color } = entry
  return <Icon className={className} style={{ color }} />
}

export default TechIcon
