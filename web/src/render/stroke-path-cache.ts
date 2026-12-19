/**
 * 笔迹轮廓的 Path2D 缓存：同一缩放桶内轮廓点集不变（ink/outline.ts 已按桶缓存），把点集折成 Path2D 后每帧填充只需一次 `fill(path)`，不必逐点 `moveTo/lineTo`。
 * 以轮廓对象为键：轮廓缓存换桶或重建时给出新对象，旧路径随 WeakMap 自然回收，不需要手工失效。Node 单测没有 Path2D，工厂返回 null 时 get 返回 null，绘制退回逐点建路径。
 */

import type { StrokeOutline } from '../ink/outline.ts'
import type { Path2DLike } from './canvas-types.ts'

/** 路径工厂：每次调用新建一个空路径；环境不支持 Path2D 时返回 null。 */
export type Path2DFactory = () => Path2DLike | null

/** 笔迹路径缓存。 */
export interface StrokePathCache {
  /** 取（或构建）轮廓对应的路径；轮廓点不足 3 个或环境不支持时返回 null。 */
  get(outline: StrokeOutline): Path2DLike | null
  /** 清空缓存（释放旧路径引用）。 */
  clear(): void
}

/**
 * 创建路径缓存。
 * @param createPath 路径工厂，缺省环境不支持时返回 null
 */
export function createStrokePathCache(createPath: Path2DFactory): StrokePathCache {
  let cache = new WeakMap<StrokeOutline, Path2DLike>()
  /** null 表示尚未探测过工厂；false 表示环境不支持，之后不再重复调用。 */
  let supported: boolean | null = null

  return {
    get(outline: StrokeOutline): Path2DLike | null {
      const points = outline.points
      if (points.length < 3) {
        return null
      }
      const cached = cache.get(outline)
      if (cached !== undefined) {
        return cached
      }
      if (supported === false) {
        return null
      }

      const path = createPath()
      if (path === null) {
        supported = false
        return null
      }
      supported = true

      const first = points[0]
      path.moveTo(first.x, first.y)
      for (let index = 1; index < points.length; index += 1) {
        const point = points[index]
        path.lineTo(point.x, point.y)
      }
      path.closePath()
      cache.set(outline, path)
      return path
    },
    clear(): void {
      cache = new WeakMap<StrokeOutline, Path2DLike>()
      supported = null
    },
  }
}
