import snapshot from '../data/weekly-listening'

const source = 'https://music.163.com/api/v1/play/record?uid=8542863175&type=1'

interface ChartResponse {
  code: number
  weekData?: {
    song: {
      name: string
      ar: { name: string }[]
      al: { name: string; picUrl: string }
    }
  }[]
}

export const weeklyListening = loadWeeklyListening()

async function loadWeeklyListening() {
  try {
    const response = await fetch(source, { signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const chart = (await response.json()) as ChartResponse
    if (chart.code !== 200 || !Array.isArray(chart.weekData)) {
      throw new Error('Weekly listening chart was unavailable')
    }

    const tracks = chart.weekData.slice(0, 10).map(({ song }) => ({
      title: song.name,
      artist: song.ar.map(({ name }) => name).join(', '),
      album: song.al.name,
      cover: song.al.picUrl.replace(/^http:/, 'https:')
    }))

    return { updatedAt: new Date().toISOString(), tracks }
  } catch (error) {
    console.warn('[Weekly listening] Using the saved chart.', error)
    return snapshot
  }
}
