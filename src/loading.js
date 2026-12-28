// Drives the loading door in index.html. It is up when the site opens and
// comes back whenever someone walks into one of the two 3D pages.

const door = document.getElementById("loading");
const GIVE_UP_AFTER_MS = 30000;
let giveUp;
let gone;

/** How far the door stands open while loading, from 0 to 1. */
export function setLoading(progress) {
  door?.style.setProperty("--p", Math.min(1, Math.max(0, progress)));
}

/** Everything is on screen: let the visitor through. */
export function finishLoading() {
  if (!door || door.hidden || door.classList.contains("is-open")) return;
  clearTimeout(giveUp);
  door.classList.add("is-open");
  gone = setTimeout(() => {
    door.hidden = true;
  }, 1150);
}

/** Close the door again, before a heavy page. Does nothing if it is up. */
export function startLoading() {
  if (!door) return;
  clearTimeout(giveUp);
  // Never keep a visitor out because one file failed.
  giveUp = setTimeout(finishLoading, GIVE_UP_AFTER_MS);
  if (!door.hidden && !door.classList.contains("is-open")) return;
  clearTimeout(gone);
  setLoading(0);
  door.classList.remove("is-open");
  door.hidden = false;
}

const settled = (img) =>
  img.complete
    ? Promise.resolve()
    : new Promise((done) => {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });

const fonts = async () => {
  const link = document.getElementById("fonts");
  if (link && link.media !== "all") {
    await new Promise((done) => {
      link.addEventListener("load", done, { once: true });
      link.addEventListener("error", done, { once: true });
    });
  }
  await document.fonts.ready;
};

/** Resolves when the fonts, the background and every picture in the first
    screen are there, or after 8 seconds. */
export async function firstScreen(background) {
  const sky = new Image();
  sky.src = background;
  const waits = [sky, ...document.querySelectorAll("#root img")]
    .filter(
      (img) =>
        img === sky || img.getBoundingClientRect().top < window.innerHeight,
    )
    .map(settled);
  waits.push(fonts());
  let count = 0;
  waits.forEach((wait) =>
    wait.then(() => {
      count += 1;
      setLoading(count / waits.length);
    }),
  );
  await Promise.race([
    Promise.all(waits),
    new Promise((done) => setTimeout(done, 8000)),
  ]);
}

startLoading();
