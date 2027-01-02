const fs = require("fs");
const path = require("path");

const detailMapImage = (tsuru) => {
  const mapImagePath = tsuru.thumbnail.replace("thumbnails", "map");

  const fileExists = fs.existsSync(
    path.resolve(__dirname, "..", "public", mapImagePath),
  );

  return fileExists ? mapImagePath : "";
};

const detailExtraImages = (tsuru) => {
  const extraInfoData = `data/extra/${Number(tsuru.number)}.json`;

  const filePath = path.resolve(__dirname, "..", "public", extraInfoData);
  try {
    currentFile = fs.readFileSync(filePath, "utf8");
    currentFileParsed = JSON.parse(currentFile);
    return currentFileParsed;
  } catch (e) {
    return [];
  }
};

const compileDetailTemplate = (handlebars, tsuru) => {
  const detailTemplateRaw = fs.readFileSync(
    path.resolve(__dirname, "..", "public/detail.handlebars"),
    "utf8",
  );

  const mapImage = detailMapImage(tsuru);

  const extraImages = detailExtraImages(tsuru);

  tsuru.next = {
    ...tsuru.next,
    number: tsuru.next.number.toString().padStart(2, "0"),
  };
  tsuru.previous = {
    ...tsuru.previous,
    number: tsuru.previous.number.toString().padStart(2, "0"),
  };

  return handlebars.compile(detailTemplateRaw)({
    tsuru: {
      ...tsuru,
      mapImage: mapImage,
      extraImages,
    },
  });
};

module.exports = { compileDetailTemplate };
