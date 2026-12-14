import Image from "next/image";
import { FaApple, FaArrowRight, FaSpotify } from "react-icons/fa";
import { SiBeatport } from "react-icons/si";
import styles from "./catalog.module.css";

const tracks = [
  { number: "01", title: "like me", artist: "J. Worra", href: "https://open.spotify.com/track/5umiuTVKIVZUXTECqaT0nt" },
  { number: "02", title: "perfect", artist: "J. Worra feat. Benni Ola", href: "https://open.spotify.com/track/4h7KuSXcA5iD4qDsiq5Jb0" },
  { number: "03", title: "back 2 u", artist: "J. Worra", href: "https://open.spotify.com/track/32hCv3uH5eZrQyiwKUbfUq" },
  { number: "04", title: "work it", artist: "J. Worra", href: "https://open.spotify.com/track/2E5kgDErt1GGv34xB8wrpc" },
];

function SinglePlatforms({ title, spotify, apple, beatport }: { title: string; spotify: string; apple: string; beatport: string }) {
  return (
    <div className={`${styles.links} ${styles.iconLinks}`} role="group" aria-label={`Listen to ${title}`}>
      <a href={spotify} aria-label="Spotify" title="Spotify" target="_blank" rel="noopener noreferrer"><FaSpotify aria-hidden="true" /></a>
      <a href={apple} aria-label="Apple Music" title="Apple Music" target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" /></a>
      <a href={beatport} aria-label="Beatport" title="Beatport" target="_blank" rel="noopener noreferrer"><SiBeatport aria-hidden="true" /></a>
    </div>
  );
}

export default function Catalog() {
  return <>
    <section id="releases" className={styles.catalog} aria-labelledby="catalog-title">
      <header className={styles.heading}>
        <div><p className={styles.eyebrow}>Releases</p><h2 id="catalog-title">Music 4<br /><em>Dancing</em></h2></div>
        <p>The first Dialogxe release: four tracks from J. Worra, built for the dance floor.</p>
      </header>
      <article className={styles.feature}>
        <div className={styles.sleeve}><Image src="/dlx001-cover.jpg" alt="Music 4 Dancing EP cover art" width={900} height={900} sizes="(max-width: 800px) 100vw, 50vw" /></div>
        <div className={styles.info}>
          <div className={styles.meta}><span>DLX001</span><span>EP · 2025</span></div>

          <div className={styles.tracks} aria-label="Music 4 Dancing EP track list">{tracks.map(track => <a key={track.number} href={track.href} target="_blank" rel="noopener noreferrer"><span>{track.title}<small>{track.artist}</small></span><FaArrowRight aria-hidden="true" /></a>)}</div>
          <div className={styles.links} aria-label="Listen to Music 4 Dancing"><span>Listen on</span><a href="https://open.spotify.com/album/4Ktfjs4DfhzMJ1gcK6NS91" target="_blank" rel="noopener noreferrer"><FaSpotify aria-hidden="true" /> Spotify</a><a href="https://music.apple.com/us/album/music-4-dancing-ep/1850544417" target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" /> Apple Music</a><a href="https://www.beatport.com/release/music-4-dancing/5555800" target="_blank" rel="noopener noreferrer"><SiBeatport aria-hidden="true" /> Beatport</a></div>
        </div>
      </article>
      <section aria-labelledby="other-releases-title">
      <h2 id="other-releases-title" className={styles.otherHeading}>Other releases</h2>
      <article className={styles.single}>
        <div className={styles.singleIntro}><p className={styles.eyebrow}>Latest release</p><h3>Love <em>Thang</em></h3><p>J. Worra · Single · 2026</p></div>
        <Image src="https://i.scdn.co/image/ab67616d0000b273fe9cd4c4471111972314be45" alt="Love Thang single artwork" width={640} height={640} className={styles.singleArt} />
        <div className={styles.singleInfo}><p>Listen to the new single</p><SinglePlatforms title="Love Thang" spotify="https://open.spotify.com/album/4GaCCiws66juGaSsnlLuE3" apple="https://music.apple.com/us/album/love-thang-single/6837495899" beatport="https://www.beatport.com/release/love-thang/7812437" /></div>
      </article>
      <section aria-labelledby="keep-listening-title">
      <article className={styles.single}>
        <div className={styles.singleIntro}><p className={styles.eyebrow}>More from Dialogxe</p><h3 id="keep-listening-title">Keep<br /><em>listening</em></h3></div>
        <Image src="https://i.scdn.co/image/ab67616d0000b27315b2d530e107573e92afa053" alt="Who Told You To Stop? single artwork" width={640} height={640} className={styles.singleArt} />
        <div className={styles.singleInfo}><p>J. Worra · Single · 2026</p><h4>Who Told You To Stop?</h4><SinglePlatforms title="Who Told You To Stop?" spotify="https://open.spotify.com/album/6JKFjKIRjhJ2eUOBWG4L4D" apple="https://music.apple.com/us/album/who-told-you-to-stop/6817845256?i=6817845262" beatport="https://www.beatport.com/release/who-told-you-to-stop/7560830" /></div>
      </article>
      <article className={`${styles.single} ${styles.catalogContinuation}`}>
        <Image src="/adored-cover.jpg" alt="Adored single artwork" width={600} height={600} className={styles.singleArt} />
        <div className={styles.singleInfo}><p>J. Worra · Single · 2026</p><h4>Adored</h4><SinglePlatforms title="Adored" spotify="https://open.spotify.com/track/5Hmp9hwnelqENrdpOn45N0" apple="https://music.apple.com/us/song/adored/6778079467" beatport="https://www.beatport.com/release/adored-extended/7038870" /></div>
      </article>
      </section>
      </section>
    </section>
    <section className={styles.invitation} aria-labelledby="invitation-title"><div><h2 id="invitation-title">Follow <em>Dialogxe</em></h2><p>New releases, music, and everything happening around the label.</p></div><div className={styles.invitationAction}><a href="https://tstack.app/dialogxe?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafixgxWH1rNyqDQ3tcjT4ZAw3evAMMd1TMitN9zbfvYzO2GtNhtUmABkhLe-A_aem_JLLhX1DOluZgexVk4fP3Ow" target="_blank" rel="noopener noreferrer">Submit a track <FaArrowRight aria-hidden="true" /></a><a className={styles.tour} href="/tour/">J. Worra tour dates <FaArrowRight aria-hidden="true" /></a></div></section>
  </>;
}
