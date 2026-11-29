import connect from '../assets/pillars/connect.webp'
import question from '../assets/pillars/question.webp'
import reflect from '../assets/pillars/reflect.webp'
import teach from '../assets/pillars/teach.webp'
import type { ToolArea } from './curriculum'

/** Author's illustrations for the four Apply pillars (transparent, 240px). */
export const pillarArt: Record<ToolArea['id'], string> = { question, reflect, connect, teach }
