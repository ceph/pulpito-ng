import { format } from "date-fns";
import convert from "color-convert";

function formatDate(orig, local = false) {
  if (!orig) return "";
  // Paddles returns UTC timestamps without a zone. Respect explicit offsets too.
  const iso = orig.replace(" ", "T");
  const date = new Date(/(Z|[+-]\d\d:?\d\d)$/i.test(iso) ? iso : iso + "Z");
  if (local) return format(date, "yyyy-MM-dd HH:mm:ss");
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function formatDay(orig) {
  if (!orig) return "";
  return format(new Date(orig), "yyyy-MM-dd");
}

function pad(num) {
  return `${num}`.padStart(2, "0");
}

function getDuration(seconds) {
  const result = {};
  let seconds_ = seconds;
  result.days = Math.floor(seconds_ / (60 * 60 * 24));
  seconds_ %= 60 * 60 * 24;
  result.hours = Math.floor(seconds_ / (60 * 60));
  seconds_ %= 60 * 60;
  result.minutes = Math.floor(seconds_ / 60);
  seconds_ %= 60;
  result.seconds = seconds_;
  return result;
}

function formatDuration(seconds) {
  let result = seconds;
  const hours = Math.floor(result / 3600);
  result %= 3600;
  const minutes = Math.floor(result / 60);
  result %= 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(result)}`;
}

function colorTint(hex, delta) {
  const hsl = convert.hex.hsl(hex);
  hsl[2] += delta;
  return "#" + convert.hsl.hex(hsl);
}

function dirName(path) {
  const array = path.split("/");
  array.splice(-1, 1, "");
  return array.join("/");
}

export { formatDate, formatDay, getDuration, formatDuration, colorTint, dirName };
