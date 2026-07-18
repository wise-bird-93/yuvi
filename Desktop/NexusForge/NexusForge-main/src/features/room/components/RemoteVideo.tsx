import { useEffect, useRef } from "react";

interface Props {
  stream: MediaStream;
  username: string;
}

export default function RemoteVideo({
  stream,
  username,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    videoRef.current.srcObject = stream;

    videoRef.current.play().catch(console.error);
  }, [stream]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black border border-white/10">

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="h-full w-full object-cover"
      />

      <div className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white backdrop-blur">
        {username}
      </div>

    </div>
  );
}