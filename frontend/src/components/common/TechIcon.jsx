import {
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
  SiReact,
  SiFramer,
  SiVite,
  SiMui,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiJsonwebtokens,
  SiPostman,
  SiPython,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { FaCss3Alt, FaLock } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'

const ICON_MAP = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: FaCss3Alt, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  react: { Icon: SiReact, color: '#61DAFB' },
  mui: { Icon: SiMui, color: '#007FFF' },
  bootstrap: { Icon: SiBootstrap, color: '#7952B3' },
  tailwind: { Icon: SiTailwindcss, color: '#38BDF8' },
  framer: { Icon: SiFramer, color: '#BB4B96' },
  vite: { Icon: SiVite, color: '#646CFF' },
  node: { Icon: SiNodedotjs, color: '#68A063' },
  express: { Icon: SiExpress, color: '#FFFFFF' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  mongoose: { Icon: SiMongoose, color: '#E11D48' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  api: { Icon: TbApi, color: '#22D3EE' },
  jwt: { Icon: SiJsonwebtokens, color: '#D63AFF' },
  bcrypt: { Icon: FaLock, color: '#10B981' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
  cpp: { Icon: SiCplusplus, color: '#00599C' },
  python: { Icon: SiPython, color: '#3776AB' },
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
