const path = require("path");
const fs = require("fs");
require("dotenv").config();
const https = require("https");
const { finished } = require("stream/promises");
const { Readable } = require("stream");
const tsuruFrom = 20;
const tsuruTo = 120;
const tsurusInfo = getTsurusInfo();
const listOfImages = [];

const generateMapImage = async (i) => {
  const thumbnailRelativePath = `img/tsurus/map/${i}.webp`;

  const thubnailImagePath = path.join(
    __dirname,
    `../public/${thumbnailRelativePath}`,
  );

  const token = process.env.MAPBOX_ACCESS_TOKEN;

  const tsuruInfo = getTsurusInfo().find(({ number }) => number == i);
  const coords = tsuruInfo.coordinates.split(`,`).map(Number);

  const lat = coords[1];
  const long = coords[0];

  const hexColor = tsuruInfo.tsuruColor;
  const color = hexColor.replace(`#`, ``);

  const imagePath = `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-s+${color}(${lat},${long})/${lat},${long},16,0/600x300.png?attribution=true&logo=true&access_token=${token}`;

  const res = await fetch(imagePath);

  const fileStream = fs.createWriteStream(thubnailImagePath);
  await finished(Readable.fromWeb(res.body).pipe(fileStream));
};

const processLoop = async () => {
  for (let i = tsuruFrom; i <= tsuruTo; i++) {
    generateMapImage(i);
  }
};

const tsurusInfo = fs.readFileSync(
  path.join(__dirname, "../public/data/tsurusData.json"),
  "utf8",
);

const tsurusInfoParsed = JSON.parse(tsurusInfo);

function getTsurusInfo() {
  return tsurusInfoParsed;
}

processLoop();
