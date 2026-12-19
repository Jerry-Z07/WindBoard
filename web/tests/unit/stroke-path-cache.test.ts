/**
 * 笔迹路径缓存单测：验证同一轮廓只建一次路径、不支持的工厂只探测一次、clear 后重建。
 */

import { describe, expect, it } from 'vitest'
import type { Vec2 } from '../../src/board/model/stroke.ts'
import type { StrokeOutline } from '../../src/ink/outline.ts'
import type { Path2DLike } from '../../src/render/canvas-types.ts'
import { createStrokePathCache } from '../../src/render/stroke-path-cache.ts'

/** 记录路径命令的假 Path2D。 */
class FakePath2D implements Path2DLike {
  readonly commands: string[] = []

  moveTo(x: number, y: number): void {
    this.commands.push(`moveTo ${x},${y}`)
  }

  lineTo(x: number, y: number): void {
    this.commands.push(`lineTo ${x},${y}`)
  }

  closePath(): void {
    this.commands.push('closePath')
  }
}

/** 造一个轮廓；点数由调用方控制。 */
function makeOutline(points: Vec2[]): StrokeOutline {
  return {
    points,
    bounds: { min: { x: 0, y: 0 }, max: { x: 10, y: 10 } },
  }
}

describe('笔迹路径缓存', () => {
  it('同一轮廓只建一次路径，命令覆盖全部顶点并闭合', () => {
    let created = 0
    const cache = createStrokePathCache(() => {
      created += 1
      return new FakePath2D()
    })
    const outline = makeOutline([
      { x: 1, y: 2 },
      { x: 3, y: 4 },
      { x: 5, y: 6 },
    ])

    const first = cache.get(outline)
    const second = cache.get(outline)

    expect(first).toBe(second)
    expect(created).toBe(1)
    expect((first as FakePath2D).commands).toEqual([
      'moveTo 1,2',
      'lineTo 3,4',
      'lineTo 5,6',
      'closePath',
    ])
  })

  it('顶点不足 3 个时不建路径', () => {
    let created = 0
    const cache = createStrokePathCache(() => {
      created += 1
      return new FakePath2D()
    })

    expect(cache.get(makeOutline([{ x: 1, y: 2 }]))).toBeNull()
    expect(created).toBe(0)
  })

  it('环境不支持 Path2D 时只探测一次', () => {
    let created = 0
    const cache = createStrokePathCache(() => {
      created += 1
      return null
    })
    const outline = makeOutline([
      { x: 1, y: 2 },
      { x: 3, y: 4 },
      { x: 5, y: 6 },
    ])

    expect(cache.get(outline)).toBeNull()
    expect(cache.get(outline)).toBeNull()
    expect(created).toBe(1)
  })

  it('不同轮廓对象各自建路径，clear 后重建', () => {
    let created = 0
    const cache = createStrokePathCache(() => {
      created += 1
      return new FakePath2D()
    })
    const first = makeOutline([
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
    ])
    const second = makeOutline([
      { x: 3, y: 3 },
      { x: 4, y: 4 },
      { x: 5, y: 5 },
    ])

    const firstPath = cache.get(first)
    const secondPath = cache.get(second)
    expect(firstPath).not.toBe(secondPath)
    expect(created).toBe(2)

    cache.clear()
    const rebuilt = cache.get(first)
    expect(rebuilt).not.toBe(firstPath)
    expect(created).toBe(3)
  })
})
