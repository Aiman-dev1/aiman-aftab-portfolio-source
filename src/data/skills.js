import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiExpress,
  SiMongodb, SiMongoose, SiTailwindcss, SiGit, SiGithub, SiPostman,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'

// Each skill: name, icon component, brand color (used at low opacity), category for grouping
export const skills = [
  { name: 'HTML5', icon: SiHtml5, color: '#E44D26', group: 'Frontend' },
  { name: 'CSS3', icon: SiCss, color: '#264DE4', group: 'Frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F0DB4F', group: 'Frontend' },
  { name: 'React.js', icon: SiReact, color: '#61DAFB', group: 'Frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', group: 'Frontend' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#3C873A', group: 'Backend' },
  { name: 'Express.js', icon: SiExpress, color: '#9CA3AF', group: 'Backend' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', group: 'Backend' },
  { name: 'Mongoose', icon: SiMongoose, color: '#B0313F', group: 'Backend' },
  { name: 'REST APIs', icon: TbApi, color: '#6E7AF0', group: 'Backend' },
  { name: 'Git', icon: SiGit, color: '#F05032', group: 'Tools' },
  { name: 'GitHub', icon: SiGithub, color: '#9CA3AF', group: 'Tools' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37', group: 'Tools' },
  { name: 'VS Code', icon: VscVscode, color: '#3C99D4', group: 'Tools' },
]
