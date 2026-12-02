import styles from './HeroSection.module.css'
import { cn } from '@/lib/utils'

// Drawn inline (no image requests) so faces can blink and the nurse can wave.

type Person = 'doctor' | 'nurse' | 'scientist'

const tones: Record<Person, { skin: string; shade: string; top: string }> = {
  doctor: { skin: '#a8683b', shade: '#955a31', top: '#f4f7f8' },
  nurse: { skin: '#7a4a2a', shade: '#6a3f23', top: '#0b6e6e' },
  scientist: { skin: '#5b3520', shade: '#4d2c1a', top: '#2eae7d' },
}

const INK = '#1a1a2e'

export function Portrait({ person }: { person: Person }) {
  const { skin, shade, top } = tones[person]
  return (
    <svg viewBox="0 0 200 270" preserveAspectRatio="xMidYMax slice" className="block size-full" aria-hidden="true" focusable="false">
      {person === 'nurse' && (
        <g className={styles.wave}>
          <path d="M44 236 L30 178" stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <ellipse cx="28" cy="164" rx="12" ry="15" fill={skin} />
          <path d="M38 170 L46 160" stroke={skin} strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      <g className={styles.breathe}>
        <path d="M10 270 C10 214 52 194 100 194 C148 194 190 214 190 270 Z" fill={top} />
        <rect x="86" y="150" width="28" height="52" rx="12" fill={shade} />
        <path d="M80 196 L100 228 L120 196 Z" fill={shade} />
        {person !== 'nurse' && <path d="M100 228 L70 194 M100 228 L130 194" stroke="#cfd8dc" strokeWidth="3.5" fill="none" />}
        {person === 'doctor' && (
          <>
            <path d="M72 198 C70 240 130 240 128 198" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="100" cy="246" r="8" fill="#9aa5ab" />
          </>
        )}
        {person === 'nurse' && (
          <>
            <rect x="120" y="232" width="28" height="18" rx="3" fill="#fff" />
            <rect x="124" y="237" width="14" height="3" fill="#0b6e6e" />
          </>
        )}
        <g className={styles.head}>
          {person === 'scientist' && <circle cx="100" cy="100" r="58" fill={INK} />}
          <ellipse cx="62" cy="120" rx="6" ry="10" fill={skin} />
          <ellipse cx="138" cy="120" rx="6" ry="10" fill={skin} />
          <ellipse cx="100" cy="118" rx="38" ry="44" fill={skin} />
          {person === 'doctor' && (
            <path d="M61 112 C58 64 142 64 139 112 C132 90 112 80 100 80 C88 80 68 90 61 112 Z" fill={INK} />
          )}
          {person === 'scientist' && <path d="M63 108 C66 80 134 80 137 108 C124 94 76 94 63 108 Z" fill={INK} />}
          {person === 'nurse' && (
            <>
              <path d="M58 108 C56 62 144 62 142 108 C132 88 68 88 58 108 Z" fill="#e8a020" />
              <ellipse cx="100" cy="62" rx="28" ry="15" fill="#e8a020" />
              <path d="M78 66 Q100 50 122 66" stroke="#c4861a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx="62" cy="134" r="3.5" fill="#f0b845" />
              <circle cx="138" cy="134" r="3.5" fill="#f0b845" />
            </>
          )}
          <path d="M79 106 Q86 102 93 106 M107 106 Q114 102 121 106" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <g className={styles.eyes}>
            <circle cx="86" cy="119" r="3.6" fill={INK} />
            <circle cx="114" cy="119" r="3.6" fill={INK} />
            <circle cx="87.3" cy="117.8" r="1.1" fill="#fff" />
            <circle cx="115.3" cy="117.8" r="1.1" fill="#fff" />
          </g>
          <circle cx="76" cy="133" r="6" fill="#e0685a" opacity=".28" />
          <circle cx="124" cy="133" r="6" fill="#e0685a" opacity=".28" />
          <path d="M87 137 Q100 153 113 137 Z" fill="#fff" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          {person === 'doctor' && (
            <>
              <g stroke={INK} strokeWidth="3" fill="none">
                <circle cx="86" cy="119" r="10" />
                <circle cx="114" cy="119" r="10" />
                <path d="M96 119 H104" />
              </g>
              <path d="M64 128 C66 168 134 168 136 128 C130 142 122 135 113 136 Q100 160 87 136 C78 135 70 142 64 128 Z" fill={INK} opacity=".9" />
            </>
          )}
        </g>
      </g>
    </svg>
  )
}

const greetings = [
  { lang: 'pcm', text: 'How body?' },
  { lang: 'yo', text: 'Ẹ ǹlẹ́!' },
  { lang: 'ha', text: 'Sannu!' },
  { lang: 'ig', text: 'Ndewo!' },
]

/** A speech bubble that greets in four Nigerian languages, one at a time. */
export function Greeting() {
  return (
    <div aria-hidden="true" className={cn('absolute left-0 top-[7%] z-10', styles.bubble)}>
      <div className="grid rounded-2xl rounded-br-sm bg-white px-3 py-2 text-center font-display text-sm font-extrabold text-brand-teal-dark shadow-[0_8px_22px_rgba(26,26,46,0.14)] sm:px-4 sm:py-2.5 sm:text-lg">
        {greetings.map(({ lang, text }) => (
          <span key={lang} lang={lang} className={cn('col-start-1 row-start-1 whitespace-nowrap', styles.greeting)}>
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
