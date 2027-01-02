const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const tsuruFrom = 1;
const tsuruTo = 120;

const extraImagesPath = path.join(__dirname, "../data/imgs/extra");
const extraImagesTargetPath = path.join(
  __dirname,
  "../public/img/tsurus/extra",
);

const processLoop = async () => {
  console.log("processLoop");
  for (let i = tsuruFrom; i <= tsuruTo; i++) {
    const listOfImages = [];
    console.log("process", i);
    const tsuruExtraImagesPath = path.join(extraImagesPath, `${Number(i)}`);
    const tsuruExtraImagesTargetPath = path.join(
      extraImagesTargetPath,
      `${Number(i)}`,
    );

    if (!fs.existsSync(tsuruExtraImagesPath)) {
      // não existem imagens extras para este tsuru
      continue;
    }

    if (!fs.existsSync(tsuruExtraImagesTargetPath)) {
      fs.mkdirSync(tsuruExtraImagesTargetPath);
    }


    const thisTsuruExtraFiles = fs.readdirSync(tsuruExtraImagesPath);

    for (ix = 0; ix < thisTsuruExtraFiles.length; ix++) {
   
      file = thisTsuruExtraFiles[ix];
      const fullPath = path.join(tsuruExtraImagesPath, file);

      const fileTarget = path.join(tsuruExtraImagesTargetPath, `${file}.webp`);

      await sharp(fullPath).resize({ height: 1080 }).webp().toFile(fileTarget);

      const relativePath = path.relative(
        path.join(__dirname, "..", "public"),
        fileTarget,
      );

      const dirname = __dirname;
      listOfImages.push(relativePath);
    }
    console.log(listOfImages, ix);

    const outputPath = path.join(
      __dirname,
      "../public/data/extra",
      `${Number(i)}.json`,
    );
    let currentFile;
    let currentFileParsed = [];
    try{
        currentFile = fs.readFileSync(outputPath, "utf8");
        currentFileParsed = JSON.parse(currentFile);
    }catch(e){

    }
    const mergedFile = [...currentFileParsed, ...listOfImages];
    const uniqueFile = mergedFile.filter(
      (value, index, self) => index === self.findIndex((t) => t === value),
    );
    const jsonContent = JSON.stringify(uniqueFile, null, 2);

    fs.writeFileSync(outputPath, jsonContent, "utf8");
  }
};

function getTsurusInfo() {
  //read the file
  const tsurusInfo = fs.readFileSync(
    path.join(__dirname, "../public/data/tsurusData.json"),
    "utf8",
  );

  //parse the file
  const tsurusInfoParsed = JSON.parse(tsurusInfo);
  return tsurusInfoParsed;
}

processLoop();
