import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Maximize2, Play, Sparkles, Trophy } from 'lucide-react'
import { useCallback, useRef, useState, useSyncExternalStore } from 'react'
import { dbcHeroPosters, dbcPortraitMedia, dbcPosterAlt, dbcPosters, dbcSchedule, dbcScheduleUrl, dbcSemiFinal, dbcVideos } from '../data/dbc'
import { Modal } from './Modal'

type VideoFormat = keyof typeof dbcVideos
type PosterFormat = keyof typeof dbcPosters
const videoFormats = Object.keys(dbcVideos) as VideoFormat[]
const posterFormats = Object.keys(dbcPosters) as PosterFormat[]

function subscribeToViewport(notify: () => void) {
  const viewport = window.matchMedia(dbcPortraitMedia)
  viewport.addEventListener('change', notify)
  return () => viewport.removeEventListener('change', notify)
}

function preferredFormat(): VideoFormat {
  return window.matchMedia(dbcPortraitMedia).matches ? 'portrait' : 'landscape'
}

export function DbcHero() {
  const [portrait, square, landscape] = dbcHeroPosters

  return (
    <section className="dbc-hero" aria-labelledby="dbc-title">
      <div className="hub-wrap dbc-hero-grid">
        <div className="dbc-hero-copy">
          <p className="dbc-kicker">Cuộc thi Sinh viên Kinh doanh số</p>
          <h1 id="dbc-title"><span>Quá Tam</span>{' '}<span>Ba Bận</span></h1>
          <a className="dbc-hero-news" href="#dbc-timeline"><Trophy size={18} aria-hidden="true" /> Đã vào Bán kết DBC 2026 <ArrowDown size={15} aria-hidden="true" /></a>
          <p className="dbc-hero-lead">Năm sinh viên PTIT cùng xây dựng TADORA, từ trải nghiệm sản phẩm MAGIC đến kinh doanh trên TikTok Shop.</p>
          <div className="hub-actions dbc-actions">
            <a className="hub-button hub-button--dark" href="#dbc-media"><Play size={17} fill="currentColor" aria-hidden="true" /> Xem video của đội</a>
            <a className="hub-button hub-button--outline" href="/products">Khám phá sản phẩm <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="dbc-hero-poster">
          <div className="dbc-poster-mat">
            <picture>
              <source media={portrait.media} srcSet={portrait.srcSet} sizes={portrait.sizes} width={portrait.width} height={portrait.height} />
              <source media={square.media} srcSet={square.srcSet} sizes={square.sizes} width={square.width} height={square.height} />
              <img src={landscape.src} srcSet={landscape.srcSet} sizes={landscape.sizes} alt={dbcPosterAlt} width={landscape.width} height={landscape.height} fetchPriority="high" />
            </picture>
          </div>
          <figcaption>Học viện Công nghệ Bưu chính Viễn thông <span>·</span> Bán hàng online</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function DbcTimeline({ id, detailed = false }: { id: string; detailed?: boolean }) {
  const titleId = `${id}-title`

  return (
    <section className={`dbc-timeline${detailed ? ' dbc-timeline--detailed' : ''}`} id={id} aria-labelledby={titleId}>
      <div className="hub-wrap">
        <header className="dbc-section-header">
          <div>
            <p className="dbc-section-label"><CalendarDays size={16} aria-hidden="true" /> Lịch thi năm 2026</p>
            <h2 id={titleId}>Hành trình DBC 2026</h2>
          </div>
          {detailed
            ? <a className="dbc-link" href={dbcScheduleUrl} target="_blank" rel="noopener noreferrer">Xem lịch do VECOM công bố <ArrowUpRight size={18} aria-hidden="true" /></a>
            : <a className="dbc-link" href="/about#journey">Xem toàn bộ hành trình <ArrowRight size={18} aria-hidden="true" /></a>}
        </header>
        <ol className="dbc-rounds">
          {dbcSchedule.map((round) => {
            const semifinal = round.id === dbcSemiFinal.id
            return (
              <li key={round.id} className={semifinal ? 'dbc-round--milestone' : undefined}>
                <span className="dbc-round-icon" aria-hidden="true">{semifinal ? <Trophy size={15} /> : <span />}</span>
                <time dateTime={round.start} aria-label={'end' in round ? `${round.start.split('-').reverse().join('/')} đến ${round.end.split('-').reverse().join('/')}` : undefined}>{round.date}</time>
                <strong>{round.title}</strong>
                {semifinal && <span className="dbc-round-status">Đội đã vào vòng này</span>}
                {detailed && <p>{round.description}</p>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function DbcVideo({ format, onStart }: { format: VideoFormat; onStart: () => void }) {
  const video = dbcVideos[format]
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  const start = () => {
    const player = videoRef.current
    if (!player) return
    setStarted(true)
    setFailed(false)
    onStart()
    player.src = video.src
    void player.play().catch(() => {
      if (player.error) setFailed(true)
    })
    window.requestAnimationFrame(() => player.focus({ preventScroll: true }))
  }

  return (
    <div className={`dbc-video-stage dbc-video-stage--${format}`}>
      <div className="dbc-video-frame">
        <video ref={videoRef} controls={started && !failed} playsInline preload="none" poster={video.cover}
          aria-label={`Video giới thiệu đội Quá Tam Ba Bận, ${video.label.toLowerCase()}`}
          width={video.width} height={video.height} hidden={!started || failed} onError={() => setFailed(true)} />
        {(!started || failed) && (
          <button className="dbc-video-cover" type="button" onClick={start}
            aria-label={failed ? 'Thử phát lại video' : `Phát video giới thiệu, ${video.label.toLowerCase()}`}>
            <img src={video.cover} alt="" width={video.width} height={video.height} loading="lazy" decoding="async" />
            <span className="dbc-play-icon"><Play size={24} fill="currentColor" aria-hidden="true" /></span>
            <span className="dbc-video-duration">{video.duration}</span>
          </button>
        )}
      </div>
      {failed && <p className="dbc-video-error" role="status">Video gặp lỗi khi phát. <a href={video.src}>Mở tệp MP4</a></p>}
    </div>
  )
}

export function DbcMedia({ id }: { id: string }) {
  const suggested = useSyncExternalStore(subscribeToViewport, preferredFormat, () => 'landscape' as VideoFormat)
  const [chosen, setChosen] = useState<VideoFormat | null>(null)
  const [poster, setPoster] = useState<PosterFormat | null>(null)
  const closePoster = useCallback(() => setPoster(null), [])
  const format = chosen ?? suggested
  const activePoster = poster && dbcPosters[poster]
  const titleId = `${id}-title`

  return (
    <section className="dbc-media" id={id} aria-labelledby={titleId}>
      <div className="hub-wrap">
        <header className="dbc-section-header">
          <div>
            <p className="dbc-section-label"><Sparkles size={16} aria-hidden="true" /> Đội thi Quá Tam Ba Bận</p>
            <h2 id={titleId}>Gặp đội qua video và poster</h2>
          </div>
          <a className="dbc-link" href="/about#team">Xem hồ sơ thành viên <ArrowRight size={18} aria-hidden="true" /></a>
        </header>
        <div className="dbc-media-grid">
          <div className="dbc-film">
            <div className="dbc-film-header">
              <h3>Video giới thiệu</h3>
              <div className="dbc-format-picker" role="group" aria-label="Khung hình video">
                {videoFormats.map((option) => (
                  <button key={option} type="button" aria-pressed={option === format} onClick={() => setChosen(option)}>{dbcVideos[option].label}</button>
                ))}
              </div>
            </div>
            <DbcVideo key={format} format={format} onStart={() => setChosen(format)} />
          </div>
          <div className="dbc-gallery">
            <h3>Poster đội thi</h3>
            <div className="dbc-gallery-grid">
              {posterFormats.map((option) => {
                const item = dbcPosters[option]
                return (
                  <button key={option} type="button" className={`dbc-gallery-item dbc-gallery-item--${option}`} onClick={() => setPoster(option)} aria-label={`Phóng to ${item.label.toLowerCase()}`} aria-haspopup="dialog">
                    <img src={item.small} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
                    <span><span>{item.ratio}</span><Maximize2 size={15} aria-hidden="true" /></span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <Modal open={!!activePoster} onClose={closePoster} title={activePoster ? activePoster.label + ' đội Quá Tam Ba Bận' : 'Poster đội thi'} className="dbc-poster-dialog">
          {activePoster && <img src={activePoster.src} alt={dbcPosterAlt} width={activePoster.width} height={activePoster.height} />}
        </Modal>
      </div>
    </section>
  )
}
