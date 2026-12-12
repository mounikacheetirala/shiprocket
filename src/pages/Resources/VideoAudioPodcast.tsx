import SiteFooter from "../../components/Layout/SiteFooter";
import SiteHeader from "../../components/Layout/SiteHeader";
import React, { useRef, useState } from "react";
import "./VideoAudioPodcast.css";

interface PodcastEpisode {
  title: string;
  description: string;
  audioSrc: string;
}

const EPISODES: PodcastEpisode[] = [
  {
    title: "Success Story of Hats Off Accessories",
    description:
      "In this insightful podcast, entrepreneur Sunaina Harjai, founder of Hats Off Accessories, shares vital tips for budding entrepreneurs. From the importance of immersive knowledge to the power of sharing and navigating challenges, Sunaina’s journey serves as a beacon for those venturing into the entrepreneurial landscape, offering valuable guidance for success.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2024/01/Play.ht-Project-Fluttering-Blush.wav",
  },
  {
    title: "Success Story of Srijee Decors",
    description:
      "Welcome to today’s engaging podcast where we delve into the fascinating journey of Urvashi and Ayad Rahi.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/12/Play.ht-Project-Querulous-Gold.wav",
  },
  {
    title: "Success Story of Winston Electronics",
    description:
      "In this podcast episode, discover Winston Electronics’ impressive journey with Shiprocket Checkout, leading to significant conversion growth. Co-founder Nikita Malhotra applauds its superior address pre-fill, recommending it enthusiastically. The implementation yielded a substantial decrease in Return to Origin and a surge in prepaid orders. Tune in for insightful details and praise for Shiprocket’s excellent support.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/11/Welcome-to-todays-podcast-episode-where-well-dive-into-the-remarkable-journey-of-Winston.mp3",
  },
  {
    title: "Success Story of Car 101",
    description:
      "In this podcast, we celebrate the success of Car 101, an inspiring brand in India. Team Shiprocket has been a crucial partner for their shipping strategies and more. Cheers to a journey of innovation and success!",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/10/rottenIvory.wav",
  },
  {
    title: "Success Story of Little Rituals",
    description:
      "Discover Little Rituals, the pinnacle of luxury baby skincare. Goran, the visionary behind the brand, unveils the fusion of organic purity and scientific marvels. Shiprocket emerges as the ultimate ally, propelling their journey beyond shipping, with Engage Services, paperless invoicing, and RTO triumphs. A partnership that spells success.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/08/Play.ht-Project-Misty-Coffee.wav",
  },
  {
    title: "Success Story of Fuaark",
    description:
      "Welcome to today’s captivating podcast, where we dive into the remarkable journey of Rimpi Juneja, the visionary founder behind Fuaark. Fuaark stands as a prominent fitness apparel brand, catering to individuals who embrace an active and fit lifestyle. We will learn more about the collaboration of Fuaark and Shiprocket in this podcast!",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/07/Play.ht-Project-Male-Harlequin.wav",
  },
  {
    title: "Success Story of La Fabrila",
    description:
      "Welcome to today’s podcast, where we will be delving into the inspiring journey of Ankit Patel, the founder of La Fabrila. Ankit Patel is going to share his experience on how he solved the shipping issues for his business and how partnering with a reliable shipping solution helped him grow his business.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/09/Play.ht-Project-Delightful-Aqua.wav",
  },
  {
    title: "Success Story of Niharika Fab",
    description:
      "Welcome to today’s podcast, where we talk to Hardik Kanadiya, founder of Niharika Fab, an e-commerce brand that specializes in women’s ethnic clothing. Hardik is going to share his experience on how he solved the shipping issues for his business and how partnering with a reliable shipping solution helped him grow his business.",
    audioSrc:
      "https://www.shiprocket.in/wp-content/uploads/2023/05/Play.ht-ProjectSlimyBeige.wav",
  },
];

const VideoAudioPodcast: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentEpisodeIdx, setCurrentEpisodeIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleEpisodeClick = (idx: number) => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (currentEpisodeIdx === idx) {
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
        setIsPlaying(true);
      } else {
        audioEl.pause();
        setIsPlaying(false);
      }
      return;
    }

    setCurrentEpisodeIdx(idx);
    audioEl.src = EPISODES[idx].audioSrc;
    audioEl.play().catch(() => {});
    setIsPlaying(true);
  };

  const activeEpisode = EPISODES[currentEpisodeIdx];

  return (
    <div id="page" className="srpo-page">
      {/* Top Promo Strip */}
      <div className="srpo-top-strip" role="banner">
        <div className="srpo-inner srpo-top-strip__inner">
          <p className="srpo-top-strip__text">
            <img
              src="https://sr-website.shiprocket.in/wp-content/uploads/2023/11/speaker.png"
              alt="icon"
              className="srpo-speaker-icon"
            />
            Recharge Now for <strong>&nbsp;₹500&nbsp;</strong> &amp; Get
            <strong>&nbsp;₹1000*&nbsp;</strong> In Your Wallet. Use Code:
            <strong>&nbsp;FLAT500&nbsp;</strong> | Limited Period Offer On First
            Recharge
          </p>
          <div className="srpo-top-strip__cta">
            <span className="srpo-tc">*T&amp;C Apply.</span>
            <a
              href="/pages/login"
              target="_blank"
              rel="noopener noreferrer"
              className="srpo-top-strip__link"
            >
              Signup Now
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <SiteHeader />

      <main className="srpo-main">
        {/* 1. Podcasts Hero Banner */}
        <section className="srpo-hero">
          <div className="srpo-inner srpo-hero__grid">
            <div className="srpo-hero__copy">
              <h1>Podcasts</h1>
              <p className="srpo-listen-label">LISTEN NOW ON</p>
              <div className="srpo-spotify-row">
                <a
                  href="https://open.spotify.com/show/0MyRqqzAJOw6SpvfCC8L2H"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/Spotify_Logo_RGB_Green.png"
                    alt="spotify"
                  />
                </a>
              </div>
            </div>

            <div className="srpo-hero__media">
              <img
                src="https://sr-website.shiprocket.in/wp-content/uploads/2023/07/podcasts.webp"
                alt="img"
              />
            </div>
          </div>
        </section>

        {/* 2. Audio Player & Episodes List */}
        <section className="srpo-episodes-sec">
          <div className="srpo-inner srpo-episodes__grid">
            <div className="srpo-player-col">
              <a href="/" className="srpo-logo-box-link">
                <div className="srpo-audio-banner">
                  <img
                    src="https://sr-website.shiprocket.in/wp-content/uploads/2023/04/srlogoIcon.png"
                    alt="Shiprocket"
                  />
                </div>
              </a>

              <div className="srpo-player-box">
                <audio
                  ref={audioRef}
                  controls
                  className="srpo-audio-el"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                >
                  <source src={activeEpisode.audioSrc} />
                  Your browser does not support the audio tag.
                </audio>
                <h4 className="srpo-active-title">{activeEpisode.title}</h4>
              </div>
            </div>

            <div className="srpo-list-col">
              <h3>EPISODES</h3>
              <div className="srpo-episodes-stack">
                {EPISODES.map((ep, idx) => {
                  const isCurrent = currentEpisodeIdx === idx && isPlaying;
                  return (
                    <div
                      key={ep.title}
                      role="button"
                      tabIndex={0}
                      className={`srpo-episode-item ${
                        currentEpisodeIdx === idx ? "is-selected" : ""
                      }`}
                      onClick={() => handleEpisodeClick(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleEpisodeClick(idx);
                        }
                      }}
                    >
                      <span className="srpo-play-badge">
                        {isCurrent ? "⏸" : "▶"}
                      </span>
                      <div className="srpo-episode-body">
                        <h4>{ep.title}</h4>
                        <p>{ep.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default VideoAudioPodcast;
