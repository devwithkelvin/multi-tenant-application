import { redis } from "./redis";

export async function getOrSetCache<T>(
    key: string,
    fetchFn: () => Promise<T>,
    ttlSeconds: number = 300
): Promise<T> {
    try {
        const cached = await redis.get<T>(key)
        if (cached) return cached;
        const freshData = await fetchFn()
        if (freshData !== null && freshData !== undefined) {
            await redis.set(key, JSON.stringify(freshData), { ex: ttlSeconds })
        }
        return freshData
    } catch (error: any) {
        console.log(`cache error for key ${key}: `, error);
        return await fetchFn()
    }
}

