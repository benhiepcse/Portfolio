import type { Portrait as PortraitData } from '../data/portfolio';

/**
 * Hero portrait: a static 4:5 frame cropped around face and shoulders with room on the left for the leftward gaze.
 * Frame: soft violet–green halo echoing the flowering wall, plus four calibration corners. No motion by request.
 */
export function Portrait({ data, alt }: { data: PortraitData; alt: string }) {
  return (
    <figure className="hero-portrait">
      <span className="portrait-halo" aria-hidden="true" />
      <div className="portrait-frame">
        <div className="portrait-clip">
          <img src={import.meta.env.BASE_URL + data.src} width={data.width} height={data.height} alt={alt} fetchPriority="high" decoding="async" />
        </div>
        <span className="portrait-corners" aria-hidden="true"><i /><i /><i /><i /></span>
      </div>
    </figure>
  );
}
