import type { ProductListResponse } from '../../../shared/types/product'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = getQuery(event)
  try {
    return await $fetch<ProductListResponse>('/products', {
      baseURL: config.apiBase,
      query,
    })
  }
  catch (err: unknown) {
    const fetchError = err as { statusCode?: number, statusMessage?: string }

    if (fetchError.statusCode === 500) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Внутренняя ошибка сервера каталога',
      })
    }

    throw createError({
      statusCode: fetchError.statusCode || 502,
      statusMessage: fetchError.statusMessage || 'Сервер каталога временно недоступен',
    })
  }
})
