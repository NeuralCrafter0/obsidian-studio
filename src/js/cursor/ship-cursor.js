import gsap from "gsap";

export function initShipCursor({ targetMouse, lastMouse }) {
  const shipCursor = document.getElementById("shipCursor");
  const shipState = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    angle: 0,
    targetX: window.innerWidth * 0.5,
    targetY: window.innerHeight * 0.5,
  };

  window.addEventListener("pointermove", (e) => {
    shipState.targetX = e.clientX;
    shipState.targetY = e.clientY;
  });

  function updateShipCursor(speed) {
    shipState.x += (shipState.targetX - shipState.x) * 0.18;
    shipState.y += (shipState.targetY - shipState.y) * 0.18;

    const dx = shipState.targetX - shipState.x;
    const dy = shipState.targetY - shipState.y;
    const motion = Math.hypot(dx, dy);
    if (motion > 0.4) {
      const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      let delta = targetAngle - shipState.angle;
      while (delta > 180) delta -= 360;
      while (delta < -180) delta += 360;
      shipState.angle += delta * 0.14;
    }

    const tilt = Math.min(speed * 3, 12) * (dx > 0 ? 1 : -1);
    shipCursor.style.transform =
      `translate3d(${shipState.x}px, ${shipState.y}px, 0) translate(-50%, -50%) rotate(${shipState.angle + tilt * 0.15}deg)`;

    shipCursor.classList.toggle("is-thrust", speed > 0.02);
    shipCursor.classList.toggle("is-boost", speed > 0.12);
  }

  const shipTicker = () => {
    const spd = Math.hypot(
      (targetMouse.x - lastMouse.x) * window.innerWidth,
      (targetMouse.y - lastMouse.y) * window.innerHeight
    ) / 16;
    updateShipCursor(spd);
  };
  gsap.ticker.add(shipTicker);

  return shipCursor;
}