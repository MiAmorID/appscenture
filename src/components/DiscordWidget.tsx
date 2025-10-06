import React, { useEffect, useRef, useState } from "react";

const DiscordWidget: React.FC = () => {
  const [active, setActive] = useState(false);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setActive(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <style>{`
        .discord-float {
          position: fixed;
          bottom: 18px;
          right: 18px;
          background: linear-gradient(135deg, #5865f2, #4752c4);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(88, 101, 242, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 1000;
          animation: pulse 2.8s infinite;
          transition: all 0.25s ease;
        }
        .discord-float:hover {
          transform: scale(1.2);
        }
        .discord-float svg {
          width: 18px;
          height: 18px;
          fill: white;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(88, 101, 242, 0.4); }
          50% { box-shadow: 0 0 0 8px rgba(88, 101, 242, 0); }
        }
        .discord-popup {
          position: fixed;
          bottom: 56px;
          right: 14px;
          width: 260px;
          background: rgba(30, 41, 59, 0.92);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
          color: white;
          overflow: hidden;
          transform: translateY(10px);
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s ease;
          z-index: 999;
        }
        .discord-popup.active {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }
        .discord-popup-header {
          display: flex;
          align-items: center;
          padding: 8px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .discord-popup-header .icon {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          background: #5865f2;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 8px;
        }
        .discord-popup-header svg {
          width: 14px;
          height: 14px;
          fill: white;
        }
        .discord-popup-header h3 {
          margin: 0;
          font-size: 13px;
        }
        .discord-popup-body {
          padding: 10px;
          text-align: center;
        }
        .discord-popup-body p {
          font-size: 12px;
          color: #cbd5e1;
          margin-bottom: 6px;
        }
        .discord-popup-body .avatars {
          display: flex;
          justify-content: center;
          margin: 8px 0;
        }
        .discord-popup-body .avatars img {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1px solid #1e293b;
          margin-right: -6px;
        }
        .discord-popup-body a.join-btn {
          display: inline-block;
          background: linear-gradient(135deg, #5865f2, #4752c4);
          padding: 6px 14px;
          border-radius: 8px;
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 12px;
          transition: 0.3s;
        }
        .discord-popup-body a.join-btn:hover {
          box-shadow: 0 0 6px rgba(88, 101, 242, 0.5);
        }
        .discord-popup-footer {
          background: rgba(15, 23, 42, 0.8);
          text-align: center;
          padding: 6px;
          font-size: 10px;
          color: #94a3b8;
        }
        .discord-popup-footer a {
          color: #94a3b8;
          text-decoration: none;
        }
        @media (max-width: 480px) {
          .discord-popup {
            width: 85%;
            right: 7%;
          }
        }
      `}</style>
      <div
        ref={btnRef}
        className="discord-float"
        title="Join our Discord"
        onClick={() => setActive((v) => !v)}
        role="button"
        aria-label="Open Discord widget"
      >
        <svg viewBox="0 0 71 55" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M60.104 4.552A58.683 58.683 0 0046.852.8a.22.22 0 00-.233.11 40.763 40.763 0 00-1.8 3.699c-5.356-.8-10.678-.8-15.932 0a37.879 37.879 0 00-1.85-3.699.228.228 0 00-.233-.11 58.493 58.493 0 00-13.252 3.753.213.213 0 00-.1.085C2.083 18.73-.42 32.693.13 46.523a.25.25 0 00.095.181A59.767 59.767 0 0018.03 55a.23.23 0 00.25-.082 41.991 41.991 0 003.56-5.787.225.225 0 00-.123-.316 38.794 38.794 0 01-5.539-2.636.228.228 0 01-.022-.379c.374-.28.748-.57 1.1-.865a.22.22 0 01.23-.03c11.619 5.318 24.198 5.318 35.682 0a.22.22 0 01.232.027c.354.295.727.586 1.103.868a.228.228 0 01-.021.379 36.444 36.444 0 01-5.542 2.635.225.225 0 00-.12.317 47.18 47.18 0 003.558 5.786.23.23 0 00.252.083 59.76 59.76 0 0017.804-8.3.23.23 0 00.094-.18c.749-15.486-1.273-29.4-9.056-41.886a.185.185 0 00-.1-.086zM23.725 37.028c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191zm23.625 0c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191z"/>
        </svg>
      </div>

      <div
        ref={widgetRef}
        className={`discord-popup${active ? " active" : ""}`}
        role="dialog"
        aria-hidden={!active}
      >
        <div className="discord-popup-header">
          <div className="icon" aria-hidden>
            <svg viewBox="0 0 71 55" xmlns="http://www.w3.org/2000/svg">
              <path d="M60.104 4.552A58.683 58.683 0 0046.852.8a.22.22 0 00-.233.11 40.763 40.763 0 00-1.8 3.699c-5.356-.8-10.678-.8-15.932 0a37.879 37.879 0 00-1.85-3.699.228.228 0 00-.233-.11 58.493 58.493 0 00-13.252 3.753.213.213 0 00-.1.085C2.083 18.73-.42 32.693.13 46.523a.25.25 0 00.095.181A59.767 59.767 0 0018.03 55a.23.23 0 00.25-.082 41.991 41.991 0 003.56-5.787.225.225 0 00-.123-.316 38.794 38.794 0 01-5.539-2.636.228.228 0 01-.022-.379c.374-.28.748-.57 1.1-.865a.22.22 0 01.23-.03c11.619 5.318 24.198 5.318 35.682 0a.22.22 0 01.232.027c.354.295.727.586 1.103.868a.228.228 0 01-.021.379 36.444 36.444 0 01-5.542 2.635.225.225 0 00-.12.317 47.18 47.18 0 003.558 5.786.23.23 0 00.252.083 59.76 59.76 0 0017.804-8.3.23.23 0 00.094-.18c.749-15.486-1.273-29.4-9.056-41.886a.185.185 0 00-.1-.086zM23.725 37.028c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191zm23.625 0c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191z"/>
            </svg>
          </div>
          <h3>Join Our Discord</h3>
        </div>
        <div className="discord-popup-body">
          <p>Chat with our community & get instant support 💬</p>
          <div className="avatars">
            <img src="https://cdn.discordapp.com/embed/avatars/0.png" alt="" />
            <img src="https://cdn.discordapp.com/embed/avatars/1.png" alt="" />
            <img src="https://cdn.discordapp.com/embed/avatars/2.png" alt="" />
            <img src="https://cdn.discordapp.com/embed/avatars/3.png" alt="" />
          </div>
          <a
            className="join-btn"
            href="https://discord.gg/SsfnStKG"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Server
          </a>
        </div>
        <div className="discord-popup-footer">
          <a
            href="https://discord.com/channels/1368700292744613988/1368700293180555274"
            target="_blank"
            rel="noopener noreferrer"
          >
            Go to Channel
          </a>
        </div>
      </div>
      <style jsx global>{`
        .discord-float {
          position: fixed;
          bottom: 25px;
          right: 25px;
          background: linear-gradient(135deg, #5865f2, #4752c4);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          box-shadow: 0 6px 20px rgba(88, 101, 242, 0.6);
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 1000;
          animation: pulse 2.5s infinite;
          transition: all 0.3s ease;
        }
        .discord-float:hover {
          transform: scale(1.1);
        }
        .discord-float svg {
          width: 32px;
          height: 32px;
          fill: white;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(88, 101, 242, 0.4); }
          50% { box-shadow: 0 0 0 15px rgba(88, 101, 242, 0); }
        }
        .discord-popup {
          position: fixed;
          bottom: 95px;
          right: 20px;
          width: 320px;
          background: rgba(30, 41, 59, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
          color: white;
          overflow: hidden;
          transform: translateY(20px);
          opacity: 0;
          pointer-events: none;
          transition: all 0.4s ease;
          z-index: 999;
        }
        .discord-popup.active {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }
        .discord-popup-header {
          display: flex;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .discord-popup-header .icon {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          background: #5865f2;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 10px;
        }
        .discord-popup-header svg {
          width: 28px;
          height: 28px;
          fill: white;
        }
        .discord-popup-header h3 {
          margin: 0;
          font-size: 17px;
        }
        .discord-popup-body {
          padding: 15px;
          text-align: center;
        }
        .discord-popup-body p {
          font-size: 14px;
          color: #cbd5e1;
        }
        .discord-popup-body .avatars {
          display: flex;
          justify-content: center;
          margin: 15px 0;
        }
        .discord-popup-body .avatars img {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          border: 2px solid #1e293b;
          margin-right: -10px;
        }
        .discord-popup-body a.join-btn {
          display: inline-block;
          background: linear-gradient(135deg, #5865f2, #4752c4);
          padding: 10px 20px;
          border-radius: 12px;
          color: white;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s;
        }
        .discord-popup-body a.join-btn:hover {
          box-shadow: 0 0 15px rgba(88, 101, 242, 0.6);
        }
        .discord-popup-footer {
          background: rgba(15, 23, 42, 0.8);
          text-align: center;
          padding: 10px;
          font-size: 12px;
          color: #94a3b8;
        }
        .discord-popup-footer a {
          color: #94a3b8;
          text-decoration: none;
        }
        @media (max-width: 480px) {
          .discord-popup {
            width: 90%;
            right: 5%;
          }
        }
      `}</style>
    </>
  );
};

export default DiscordWidget;
