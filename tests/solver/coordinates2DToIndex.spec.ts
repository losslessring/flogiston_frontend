import { expect, test } from '@playwright/test'

import { coordinates2dToIndex } from '../../src/solver/utils'

test.describe('coordinates to index', () => {
    test('should return index', async () => {
        const result = coordinates2dToIndex(10, 10, 10)
        const expected = 110
        await expect(result).toStrictEqual(expected)
    })
})
