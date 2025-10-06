import React from "react";
import "./DiscordWidget.css"; // Assuming you will create a separate CSS file for styles

const DiscordWidget: React.FC = () => {
  const toggleWidget = () => {
    const discordWidget = document.getElementById("discordWidget");
    if (discordWidget) {
      discordWidget.classList.toggle("active");
    }
  };

  const closeWidget = (e: MouseEvent) => {
    const discordWidget = document.getElementById("discordWidget");
    const discordBtn = document.getElementById("discordBtn");
    if (
      discordWidget &&
      !discordWidget.contains(e.target as Node) &&
      discordBtn &&
      !discordBtn.contains(e.target as Node)
    ) {
      discordWidget.classList.remove("active");
    }
  };

  React.useEffect(() => {
    document.addEventListener("click", closeWidget);
    return () => {
      document.removeEventListener("click", closeWidget);
    };
  }, []);

  return (
    <>
      <div className="discord-float" id="discordBtn" title="Join our Discord" onClick={toggleWidget}>
        <svg viewBox="0 0 71 55" xmlns="http://www.w3.org/2000/svg">
          <path d="M60.104 4.552A58.683 58.683 0 0046.852.8a.22.22 0 00-.233.11 40.763 40.763 0 00-1.8 3.699c-5.356-.8-10.678-.8-15.932 0a37.879 37.879 0 00-1.85-3.699.228.228 0 00-.233-.11 58.493 58.493 0 00-13.252 3.753.213.213 0 00-.1.085C2.083 18.73-.42 32.693.13 46.523a.25.25 0 00.095.181A59.767 59.767 0 0018.03 55a.23.23 0 00.25-.082 41.991 41.991 0 003.56-5.787.225.225 0 00-.123-.316 38.794 38.794 0 01-5.539-2.636.228.228 0 01-.022-.379c.374-.28.748-.57 1.1-.865a.22.22 0 01.23-.03c11.619 5.318 24.198 5.318 35.682 0a.22.22 0 01.232.027c.354.295.727.586 1.103.868a.228.228 0 01-.021.379 36.444 36.444 0 01-5.542 2.635.225.225 0 00-.12.317 47.18 47.18 0 003.558 5.786.23.23 0 00.252.083 59.76 59.76 0 0017.804-8.3.23.23 0 00.094-.18c.749-15.486-1.273-29.4-9.056-41.886a.185.185 0 00-.1-.086zM23.725 37.028c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191zm23.625 0c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191z"/>
        </svg>
      </div>

      <div className="discord-popup" id="discordWidget">
        <div className="discord-popup-header">
          <div className="icon">
            <svg viewBox="0 0 71 55" xmlns="http://www.w3.org/2000/svg">
              <path d="M60.104 4.552A58.683 58.683 0 0046.852.8a.22.22 0 00-.233.11 40.763 40.763 0 00-1.8 3.699c-5.356-.8-10.678-.8-15.932 0a37.879 37.879 0 00-1.85-3.699.228.228 0 00-.233-.11 58.493 58.493 0 00-13.252 3.753.213.213 0 00-.1.085C2.083 18.73-.42 32.693.13 46.523a.25.25 0 00.095.181A59.767 59.767 0 0018.03 55a.23.23 0 00.25-.082 41.991 41.991 0 003.56-5.787.225.225 0 00-.123-.316 38.794 38.794 0 01-5.539-2.636.228.228 0 01-.022-.379c.374-.28.748-.57 1.1-.865a.22.22 0 01.23-.03c11.619 5.318 24.198 5.318 35.682 0a.22.22 0 01.232.027c.354.295.727.586 1.103.868a.228.228 0 01-.021.379 36.444 36.444 0 01-5.542 2.635.225.225 0 00-.12.317 47.18 47.18 0 003.558 5.786.23.23 0 00.252.083 59.76 59.76 0 0017.804-8.3.23.23 0 00.094-.18c.749-15.486-1.273-29.4-9.056-41.886a.185.185 0 00-.1-.086zM23.725 37.028c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191zm23.625 0c-3.497 0-6.38-3.225-6.38-7.191s2.828-7.192 6.38-7.192 6.412 3.26 6.38 7.192c0 3.966-2.828 7.191-6.38 7.191z"/>
            </svg>
          </div>
          <h3>Join Our Discord</h3>
        </div>
        <div className="discord-popup-body">
          <p>Chat with our community & get instant support 💬</p>
          <div className="avatars">
            <img src="https://cdn.discordapp.com/embed/avatars/0.png" alt="Avatar 1"/>
            <img src="https://cdn.discordapp.com/embed/avatars/1.png" alt="Avatar 2"/>
            <img src="https://cdn.discordapp.com/embed/avatars/2.png" alt="Avatar 3"/>
            <img src="https://cdn.discordapp.com/embed/avatars/3.png" alt="Avatar 4"/>
          </div>
          <a href="https://discord.gg/SsfnStKG" target="_blank" className="join-btn">Join Server</a>
        </div>
        <div className="discord-popup-footer">
          <a href="https://discord.com/channels/1368700292744613988/1368700293180555274" target="_blank">Go to Channel</a>
        </div>
      </div>
    </>
  );
};

export default DiscordWidget;