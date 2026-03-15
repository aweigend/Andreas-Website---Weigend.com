import { createClient } from 'redis'

const redis = createClient({
  url: process.env.REDIS_URL,
})

export async function getRedisClient() {
  try {
    await redis.ping()
  } catch {
    await redis.connect()
  }
  return redis
}
