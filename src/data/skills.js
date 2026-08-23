import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiExpress,
  SiMongodb, SiMongoose, SiTailwindcss, SiGit, SiGithub, SiPostman,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'

// Each skill: name, icon component, brand color, category for grouping, proficiency %
export const skills = [
  { name: 'HTML5', icon: SiHtml5, color: '#E44D26', group: 'Frontend', proficiency: 90 },
  { name: 'CSS3', icon: SiCss, color: '#264DE4', group: 'Frontend', proficiency: 85 },
  { name: 'JavaScript', icon: SiJavascript, color: '#F0DB4F', group: 'Frontend', proficiency: 80 },
  { name: 'React.js', icon: SiReact, color: '#61DAFB', group: 'Frontend', proficiency: 82 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', group: 'Frontend', proficiency: 85 },
  { name: 'Node.js', icon: SiNodedotjs, color: '#3C873A', group: 'Backend', proficiency: 75 },
  { name: 'Express.js', icon: SiExpress, color: '#9CA3AF', group: 'Backend', proficiency: 72 },
  { name: 'REST APIs', icon: TbApi, color: '#6E7AF0', group: 'Backend', proficiency: 78 },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', group: 'Database', proficiency: 70 },
  { name: 'Mongoose', icon: SiMongoose, color: '#B0313F', group: 'Database', proficiency: 68 },
  { name: 'Git', icon: SiGit, color: '#F05032', group: 'Tools', proficiency: 80 },
  { name: 'GitHub', icon: SiGithub, color: '#9CA3AF', group: 'Tools', proficiency: 82 },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37', group: 'Tools', proficiency: 75 },
  { name: 'VS Code', icon: VscVscode, color: '#3C99D4', group: 'Tools', proficiency: 90 },
]
