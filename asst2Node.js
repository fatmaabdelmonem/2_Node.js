//1
function logCurrentPath() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}
logCurrentPath();
/////////////////////////////
//2
const path = require("path");
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/asst2.pdf"));
/////////////////////////////
//3
function buildPath(obj) {
  return path.format({
    dir: obj.dir,
    name: obj.name,
    ext: obj.ext
  });
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
/////////////////////////////
//4
function getFileExtension(filePath) {
  return path.extname(filePath);
}
console.log(getFileExtension("/docs/readme.md"));
/////////////////////////////
//5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}
console.log(parsePath("/home/app/asst2.js"));
/////////////////////////////
//6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));
console.log(isAbsolutePath("file.txt"));
/////////////////////////////
//7
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "RouteCourse", "asst2.js"));
/////////////////////////////
//8
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./ASST.js"));
/////////////////////////////
//9
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
/////////////////////////////
//10
const fs = require("fs");
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error:", err.message);
    } else {
      console.log(`The ${path.basename(filePath)} is deleted'.`);
    }
  });
}
deleteFile("/path/to/file.txt");
/////////////////////////////
//11
function createFolder(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true });
  console.log("Success");
}
createFolder("./newFolder");
/////////////////////////////
//12
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");
//////////////////////////////
// 13
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");
//////////////////////////////
// 14
function readFileSyncAndLog(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    console.log("the file content =>", data);
  } catch (err) {
    console.error("Error reading file:", err.message);
    }
}
readFileSyncAndLog("./ASST.js");
//////////////////////////////
// 15
function writeFileAsync(path, content) {
  fs.writeFile(path, content, (err) => {
    if (err) {
      console.error("Error writing file:", err.message);
    } else {
      console.log("File written successfully.");
    }
  });
}
writeFileAsync("./async.txt", "Async save");
//////////////////////////////
// 16
function directoryExists(dirPath) {
  try {
    return fs.existsSync(dirPath) && fs.lstatSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}
console.log(directoryExists("./asst2.txt")); 
console.log(directoryExists("./newFolder"));
//////////////////////////////
// 17
const os = require("os");
function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(getOSInfo());
//////////////////////////////