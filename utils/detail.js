const fs = require("fs");
const path = require("path");


const detailMapImage = (tsuru)=>{

  const mapImagePath = tsuru.thumbnail.replace("thumbnails","map");

  const fileExists = fs.existsSync(
     path.resolve(__dirname, "..", "public",mapImagePath),
  )

  return fileExists ? mapImagePath : "" 
}

const compileDetailTemplate = (handlebars, tsuru) => {
  const detailTemplateRaw = fs.readFileSync(
    path.resolve(__dirname, "..", "public/detail.handlebars"),
    "utf8",
  );


  const mapImage = detailMapImage(tsuru);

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
      mapImage:mapImage
    },
  });
};

module.exports = { compileDetailTemplate };
