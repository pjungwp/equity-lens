import { z } from 'zod'
import { LectureModuleSchema, type LectureModule } from '../../types/schemas'
import { module1 } from './module1'
import { module2 } from './module2'
import { module3 } from './module3'
import { module4 } from './module4'
import { module5 } from './module5'

/** All lecture modules, validated at load. */
export const lectures: LectureModule[] = z.array(LectureModuleSchema).parse([module1, module2, module3, module4, module5])

export function getLecture(id: string): LectureModule | undefined {
  return lectures.find((m) => m.id === id)
}
