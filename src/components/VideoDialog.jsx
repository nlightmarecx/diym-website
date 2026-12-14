import { useEffect, useRef } from "react";

/** The full video with sound and controls. Escape, the button or a click
    outside closes it. */
const VideoDialog = ({ project, onClose }) => {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={project.name}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      <div
        style={{
          aspectRatio: project.aspect,
          width: `min(92vw, calc(82dvh * ${project.aspect}))`,
        }}
      >
        <iframe
          title={project.name}
          src={`https://www.youtube-nocookie.com/embed/${project.video}?autoplay=1&rel=0&playsinline=1`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mx-auto mt-3 block min-h-[44px] px-6 font-medium underline underline-offset-4"
      >
        Close video
      </button>
    </dialog>
  );
};

export default VideoDialog;
